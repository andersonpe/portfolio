import { describe, expect, it } from 'vitest';
import { qrMatrix } from './qr';

describe('qrMatrix', () => {
  it('"A" cabe na versão 1 (21 × 21)', () => {
    const m = qrMatrix('A');
    expect(m.version).toBe(1);
    expect(m.size).toBe(21);
  });

  it('escolhe a menor versão que comporta o texto no nível H', () => {
    const casos: Record<number, number> = { 7: 1, 8: 2, 14: 2, 15: 3, 24: 3, 25: 4, 119: 10 };
    for (const [bytes, versao] of Object.entries(casos)) {
      const m = qrMatrix('x'.repeat(+bytes));
      expect(m.version, `${bytes} bytes`).toBe(versao);
      expect(m.size).toBe(17 + 4 * versao);
    }
  });

  it('recusa textos acima de 119 bytes (contando UTF-8)', () => {
    expect(() => qrMatrix('x'.repeat(120))).toThrow();
    expect(() => qrMatrix('ç'.repeat(59))).not.toThrow();   // 118 bytes
    expect(() => qrMatrix('ç'.repeat(60))).toThrow();       // 120 bytes
  });

  it('é determinístico', () => {
    const a = qrMatrix('https://apds.me/#/blog/pix-no-erp');
    const b = qrMatrix('https://apds.me/#/blog/pix-no-erp');
    const dump = (m: typeof a) => Array.from({ length: m.size }, (_, r) => Array.from({ length: m.size }, (_, c) => (m.get(r, c) ? 1 : 0)).join('')).join('/');
    expect(dump(a)).toBe(dump(b));
  });

  it('desenha os três marcadores de posição (7 × 7) e suas bordas claras', () => {
    const m = qrMatrix('https://apds.me/#/blog/pix-no-erp');
    const n = m.size;
    for (const [r0, c0] of [[0, 0], [0, n - 7], [n - 7, 0]]) {
      for (let dr = 0; dr < 7; dr++) for (let dc = 0; dc < 7; dc++) {
        const escuro = Math.max(Math.abs(dr - 3), Math.abs(dc - 3)) !== 2;
        expect(m.get(r0 + dr, c0 + dc), `(${r0 + dr},${c0 + dc})`).toBe(escuro);
      }
    }
    for (let i = 0; i < 8; i++) expect(m.get(7, i)).toBe(false);   // separador do canto superior esquerdo
  });

  it('tem as linhas de sincronismo alternadas e o módulo escuro fixo', () => {
    const m = qrMatrix('https://apds.me/#/blog/pix-no-erp');
    const n = m.size;
    for (let i = 8; i < n - 8; i++) {
      expect(m.get(6, i)).toBe(i % 2 === 0);
      expect(m.get(i, 6)).toBe(i % 2 === 0);
    }
    expect(m.get(n - 8, 8)).toBe(true);
  });

  it('grava a informação de formato duas vezes, iguais, no nível H e com BCH válido', () => {
    const m = qrMatrix('https://apds.me/#/blog/pix-no-erp');
    const n = m.size;
    let a = 0, b = 0;
    for (let i = 0; i < 15; i++) {
      const r1 = i < 6 ? [i, 8] : i < 8 ? [i + 1, 8] : [n - 15 + i, 8];
      const r2 = i < 8 ? [8, n - 1 - i] : i < 9 ? [8, 15 - i] : [8, 14 - i];
      a |= (m.get(r1[0], r1[1]) ? 1 : 0) << i;
      b |= (m.get(r2[0], r2[1]) ? 1 : 0) << i;
    }
    expect(a).toBe(b);
    const f = a ^ 0x5412;
    expect(f >> 13).toBe(2);                          // nível de correção H = 10
    let rest = f;
    for (let i = 14; i >= 10; i--) if ((rest >> i) & 1) rest ^= 0x537 << (i - 10);
    expect(rest).toBe(0);                             // resto da divisão pelo polinômio gerador
  });
});
