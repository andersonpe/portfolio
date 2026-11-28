import { describe, expect, it } from 'vitest';
import { qrMatrix } from './qr';
import { brandedQr, brandedQrSvg, QR_COLORS } from './qr-brand';

const URL_EXEMPLO = 'https://apds.me/#/blog/sql-para-mongodb';

describe('brandedQr', () => {
  const q = qrMatrix(URL_EXEMPLO);
  const b = brandedQr(q);
  const posicoes = () => Array.from(b.modules.matchAll(/M([\d.]+) ([\d.]+)h\.5v\.5h-\.5z/g)).map((m) => ({ c: Math.floor(+m[1]), r: Math.floor(+m[2]) }));

  it('soma a margem de 3 módulos em cada lado', () => {
    expect(b.quiet).toBe(3);
    expect(b.total).toBe(q.size + 6);
  });

  it('reserva uma placa central ímpar, centrada e com cerca de 20% do lado', () => {
    expect(b.plate.size % 2).toBe(1);
    expect(b.plate.x).toBe((q.size - b.plate.size) / 2);
    expect(b.plate.y).toBe(b.plate.x);
    expect(b.plate.size / q.size).toBeGreaterThan(0.15);
    expect(b.plate.size / q.size).toBeLessThan(0.25);
  });

  it('desenha só os módulos escuros que ficam fora dos marcadores e da placa', () => {
    const n = q.size, { x, size } = b.plate;
    let esperados = 0;
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
      const finder = (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);
      const placa = r >= x && r < x + size && c >= x && c < x + size;
      if (q.get(r, c) && !finder && !placa) esperados++;
    }
    const pos = posicoes();
    expect(pos).toHaveLength(esperados);
    expect(pos.every(({ r, c }) => q.get(r, c))).toBe(true);
  });

  it('o logo cabe dentro da placa', () => {
    expect(b.logo.x).toBeGreaterThanOrEqual(b.plate.x);
    expect(b.logo.y).toBeGreaterThanOrEqual(b.plate.y);
    expect(b.logo.x + b.logo.width).toBeLessThanOrEqual(b.plate.x + b.plate.size);
    expect(b.logo.y + b.logo.height).toBeLessThanOrEqual(b.plate.y + b.plate.size);
  });

  it('posiciona os três marcadores nos cantos', () => {
    expect(b.finders).toEqual([{ x: 0, y: 0 }, { x: q.size - 7, y: 0 }, { x: 0, y: q.size - 7 }]);
  });
});

describe('brandedQrSvg', () => {
  it('gera um SVG válido, com as cores da marca e o logo', () => {
    const b = brandedQr(qrMatrix(URL_EXEMPLO));
    const svg = brandedQrSvg(b);
    const doc = new DOMParser().parseFromString(svg, 'image/svg+xml');
    expect(doc.querySelector('parsererror')).toBeNull();
    expect(doc.documentElement.getAttribute('viewBox')).toBe(`0 0 ${b.total} ${b.total}`);
    expect(svg).toContain(QR_COLORS.fg);
    expect(svg).toContain(QR_COLORS.bg);
    expect(doc.querySelectorAll('svg svg')).toHaveLength(1);   // o logo
  });
});
