import { QrMatrix } from './qr';
import { QR_LOGO } from './qr-logo.data';

/** Cores fixas: o QR Code nunca inverte no tema escuro (precisa de fundo claro para ser lido). */
export const QR_COLORS = { fg: '#06392F', bg: '#FAF7F2', ink: '#1C1B19' } as const;

export interface BrandedQr {
  /** lado total, em módulos, incluindo a margem */
  total: number;
  /** margem (zona de silêncio), em módulos */
  quiet: number;
  /** módulos de dados como um único caminho SVG (quadrados de cantos arredondados) */
  modules: string;
  /** canto superior esquerdo de cada marcador de posição (finder) */
  finders: { x: number; y: number }[];
  /** placa clara no centro, onde fica o logo */
  plate: { x: number; y: number; size: number };
  logo: { x: number; y: number; width: number; height: number };
}

/**
 * Modelo do QR Code com a marca. Mantém o que garante a leitura: correção H, margem de 3 módulos,
 * marcadores quase quadrados e área central limpa de cerca de 20% do lado (o logo ocupa 74% dela).
 */
export function brandedQr(q: QrMatrix): BrandedQr {
  const n = q.size, quiet = 3;
  let s = Math.max(5, Math.round(n * 0.2));
  if (s % 2 === 0) s++;
  const lo = (n - s) / 2;
  const inFinder = (r: number, c: number) => (r < 7 && c < 7) || (r < 7 && c >= n - 7) || (r >= n - 7 && c < 7);
  let d = '';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    if (!q.get(r, c) || inFinder(r, c)) continue;
    if (r >= lo && r < lo + s && c >= lo && c < lo + s) continue;
    d += `M${c + 0.25} ${r + 0.25}h.5v.5h-.5z`;
  }
  const [, , bw, bh] = QR_LOGO.bbox;
  const lw = s * 0.74, lh = (lw * bh) / bw;
  return {
    total: n + 2 * quiet, quiet, modules: d,
    finders: [{ x: 0, y: 0 }, { x: n - 7, y: 0 }, { x: 0, y: n - 7 }],
    plate: { x: lo, y: lo, size: s },
    logo: { x: lo + (s - lw) / 2, y: lo + (s - lh) / 2, width: lw, height: lh },
  };
}

/** O mesmo QR Code como arquivo SVG (para baixar ou imprimir). */
export function brandedQrSvg(b: BrandedQr): string {
  const { fg, bg, ink } = QR_COLORS;
  const [tx, ty] = QR_LOGO.translate;
  const fin = b.finders.map((f) =>
    `<rect x="${f.x + 0.5}" y="${f.y + 0.5}" width="6" height="6" rx="0.25" fill="none" stroke="${fg}" stroke-width="1"/>` +
    `<rect x="${f.x + 2}" y="${f.y + 2}" width="3" height="3" rx="0.2" fill="${fg}"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${b.total} ${b.total}"><rect width="${b.total}" height="${b.total}" rx="2" fill="${bg}"/>` +
    `<g transform="translate(${b.quiet} ${b.quiet})"><path fill="${fg}" stroke="${fg}" stroke-width=".5" stroke-linejoin="round" d="${b.modules}"/>${fin}` +
    `<rect x="${b.plate.x}" y="${b.plate.y}" width="${b.plate.size}" height="${b.plate.size}" rx="1" fill="${bg}"/>` +
    `<svg x="${b.logo.x}" y="${b.logo.y}" width="${b.logo.width}" height="${b.logo.height}" viewBox="${QR_LOGO.bbox.join(' ')}">` +
    `<g transform="translate(${tx} ${ty})"><path fill="${ink}" d="${QR_LOGO.letter}"/><path fill="${fg}" d="${QR_LOGO.dot}"/></g></svg></g></svg>`;
}
