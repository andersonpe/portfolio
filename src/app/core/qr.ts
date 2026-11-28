/**
 * Gerador de QR Code (ISO/IEC 18004), sem dependências.
 * Modo byte (UTF-8), correção de erros nível H (30%), versões 1 a 10 (até 119 bytes).
 * O nível H é o que permite colocar um logo no centro sem perder a leitura.
 */
export interface QrMatrix {
  readonly size: number;
  readonly version: number;
  get(row: number, col: number): boolean;
}

/** Por versão (nível H): [blocos curtos, dados por bloco curto, blocos longos (+1 dado), ECC por bloco] */
const BLOCKS: ReadonlyArray<readonly [number, number, number, number] | null> = [
  null, [1, 9, 0, 17], [1, 16, 0, 28], [2, 13, 0, 22], [4, 9, 0, 16], [2, 11, 2, 22],
  [4, 15, 0, 28], [4, 13, 1, 26], [4, 14, 2, 26], [4, 12, 4, 24], [6, 15, 2, 28],
];
const ALIGN: ReadonlyArray<readonly number[]> = [
  [], [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50],
];

// Corpo de Galois GF(256), polinômio 0x11d
const EXP: number[] = new Array(512).fill(0);
const LOG: number[] = new Array(256).fill(0);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 0x11d; }
  for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
})();
const gmul = (a: number, b: number): number => (a && b ? EXP[LOG[a] + LOG[b]] : 0);

/** Resto da divisão polinomial (códigos Reed-Solomon). */
function reedSolomon(data: number[], n: number): number[] {
  let g = [1];
  for (let i = 0; i < n; i++) {
    const ng = new Array(g.length + 1).fill(0);
    for (let j = 0; j < g.length; j++) { ng[j] ^= g[j]; ng[j + 1] ^= gmul(g[j], EXP[i]); }
    g = ng;
  }
  const r: number[] = new Array(n).fill(0);
  for (const d of data) {
    const f = d ^ r[0];
    r.shift(); r.push(0);
    for (let k = 0; k < n; k++) r[k] ^= gmul(g[k + 1], f);
  }
  return r;
}

const dataCapacity = (v: number): number => { const b = BLOCKS[v]!; return b[0] * b[1] + b[2] * (b[1] + 1); };

/** Código BCH usado nas informações de formato (15,5) e de versão (18,6). */
function bch(value: number, poly: number, bits: number): number {
  let d = value << bits;
  const top = 31 - Math.clz32(poly);
  for (let i = 31; i >= top; i--) if ((d >> i) & 1) d ^= poly << (i - top);
  return (value << bits) | d;
}

function encode(text: string): { version: number; codewords: number[] } {
  const bytes = Array.from(new TextEncoder().encode(text));
  let v = 1;
  while (v <= 10 && dataCapacity(v) * 8 < 4 + (v < 10 ? 8 : 16) + bytes.length * 8) v++;
  if (v > 10) throw new Error('Texto longo demais para o QR Code (máximo de cerca de 119 bytes).');

  const bits: number[] = [];
  const put = (val: number, len: number) => { for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1); };
  put(4, 4);                                   // modo byte
  put(bytes.length, v < 10 ? 8 : 16);
  bytes.forEach((b) => put(b, 8));
  const cap = dataCapacity(v) * 8;
  put(0, Math.min(4, cap - bits.length));      // terminador
  while (bits.length % 8) bits.push(0);
  for (let p = 0xec; bits.length < cap; p ^= 0xec ^ 0x11) put(p, 8);

  const cw: number[] = [];
  for (let i = 0; i < bits.length; i += 8) { let x = 0; for (let j = 0; j < 8; j++) x = (x << 1) | bits[i + j]; cw.push(x); }

  const [shortN, shortLen, longN, ecc] = BLOCKS[v]!;
  const blocks: { d: number[]; e: number[] }[] = [];
  let pos = 0;
  for (let i = 0; i < shortN + longN; i++) {
    const len = shortLen + (i >= shortN ? 1 : 0);
    const d = cw.slice(pos, pos + len); pos += len;
    blocks.push({ d, e: reedSolomon(d, ecc) });
  }
  const out: number[] = [];
  for (let i = 0; i < shortLen + 1; i++) for (const b of blocks) if (i < b.d.length) out.push(b.d[i]);
  for (let i = 0; i < ecc; i++) for (const b of blocks) out.push(b.e[i]);
  return { version: v, codewords: out };
}

interface Base { n: number; m: number[][]; fn: boolean[][]; }

/** Monta a matriz com os padrões fixos e posiciona os dados (ainda sem máscara). */
function build(version: number, codewords: number[]): Base {
  const n = 17 + 4 * version;
  const m = Array.from({ length: n }, () => new Array<number>(n).fill(0));
  const fn = Array.from({ length: n }, () => new Array<boolean>(n).fill(false));
  const setf = (r: number, c: number, val: boolean) => { if (r >= 0 && r < n && c >= 0 && c < n) { m[r][c] = val ? 1 : 0; fn[r][c] = true; } };

  const finder = (r0: number, c0: number) => {
    for (let dr = -1; dr <= 7; dr++) for (let dc = -1; dc <= 7; dc++) {
      const d = Math.max(Math.abs(dr - 3), Math.abs(dc - 3));
      setf(r0 + dr, c0 + dc, d !== 2 && d !== 4);
    }
  };
  finder(0, 0); finder(0, n - 7); finder(n - 7, 0);
  for (let i = 8; i < n - 8; i++) { setf(6, i, i % 2 === 0); setf(i, 6, i % 2 === 0); }

  const al = ALIGN[version];
  const last = al[al.length - 1];
  for (const ar of al) for (const ac of al) {
    if ((ar === 6 && ac === 6) || (ar === 6 && ac === last) || (ar === last && ac === 6)) continue;
    for (let dr = -2; dr <= 2; dr++) for (let dc = -2; dc <= 2; dc++) setf(ar + dr, ac + dc, Math.max(Math.abs(dr), Math.abs(dc)) !== 1);
  }
  setf(n - 8, 8, true);                        // módulo escuro fixo
  for (let i = 0; i < 9; i++) { fn[8][i] = true; fn[i][8] = true; }          // reserva do formato
  for (let i = 0; i < 8; i++) { fn[8][n - 1 - i] = true; fn[n - 1 - i][8] = true; }
  if (version >= 7) {                          // informação de versão
    const vi = bch(version, 0x1f25, 12);
    for (let i = 0; i < 18; i++) {
      const bit = ((vi >> i) & 1) === 1, a = Math.floor(i / 3), b = (i % 3) + n - 11;
      setf(a, b, bit); setf(b, a, bit);
    }
  }

  const stream: number[] = [];
  for (const c of codewords) for (let k = 7; k >= 0; k--) stream.push((c >> k) & 1);
  let bi = 0, up = true;
  for (let col = n - 1; col > 0; col -= 2) {
    if (col === 6) col--;
    for (let t = 0; t < n; t++) {
      const row = up ? n - 1 - t : t;
      for (let cc = 0; cc < 2; cc++) {
        const c = col - cc;
        if (!fn[row][c]) { m[row][c] = bi < stream.length ? stream[bi] : 0; bi++; }
      }
    }
    up = !up;
  }
  return { n, m, fn };
}

const MASKS: ReadonlyArray<(r: number, c: number) => boolean> = [
  (r, c) => (r + c) % 2 === 0,
  (r) => r % 2 === 0,
  (_r, c) => c % 3 === 0,
  (r, c) => (r + c) % 3 === 0,
  (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
  (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
  (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
  (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0,
];

function applyMask(base: Base, mask: number): number[][] {
  const { n } = base;
  const m = base.m.map((row) => row.slice());
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (!base.fn[r][c] && MASKS[mask](r, c)) m[r][c] ^= 1;
  const f = bch((2 << 3) | mask, 0x537, 10) ^ 0x5412;      // nível H = 10
  for (let i = 0; i < 15; i++) {
    const bit = (f >> i) & 1;
    if (i < 6) m[i][8] = bit; else if (i < 8) m[i + 1][8] = bit; else m[n - 15 + i][8] = bit;
    if (i < 8) m[8][n - 1 - i] = bit; else if (i < 9) m[8][15 - i] = bit; else m[8][14 - i] = bit;
  }
  return m;
}

/** Penalidade das quatro regras da norma; a máscara de menor valor é escolhida. */
function penalty(m: number[][]): number {
  const n = m.length;
  const at = (pass: number, r: number, c: number) => (pass ? m[c][r] : m[r][c]);
  const S1 = [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0], S2 = [0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1];
  let p = 0;
  for (let pass = 0; pass < 2; pass++) {
    for (let r = 0; r < n; r++) {
      let run = 1;
      for (let c = 1; c < n; c++) {
        if (at(pass, r, c) === at(pass, r, c - 1)) run++; else { if (run >= 5) p += run - 2; run = 1; }
      }
      if (run >= 5) p += run - 2;
      for (let c = 0; c <= n - 11; c++) {
        let o1 = true, o2 = true;
        for (let k = 0; k < 11; k++) { const v = at(pass, r, c + k); if (v !== S1[k]) o1 = false; if (v !== S2[k]) o2 = false; }
        if (o1) p += 40;
        if (o2) p += 40;
      }
    }
  }
  for (let r = 0; r < n - 1; r++) for (let c = 0; c < n - 1; c++) {
    if (m[r][c] === m[r][c + 1] && m[r][c] === m[r + 1][c] && m[r][c] === m[r + 1][c + 1]) p += 3;
  }
  let dark = 0;
  for (const row of m) for (const v of row) dark += v;
  return p + Math.floor(Math.abs((dark * 100) / (n * n) - 50) / 5) * 10;
}

/** Matriz de módulos do QR Code (true = escuro). Lança erro se o texto passar de ~119 bytes. */
export function qrMatrix(text: string): QrMatrix {
  const { version, codewords } = encode(text);
  const base = build(version, codewords);
  let best = applyMask(base, 0), bestP = penalty(best);
  for (let k = 1; k < 8; k++) {
    const mm = applyMask(base, k), p = penalty(mm);
    if (p < bestP) { bestP = p; best = mm; }
  }
  return { size: base.n, version, get: (r, c) => best[r][c] === 1 };
}
