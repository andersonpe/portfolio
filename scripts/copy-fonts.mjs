/**
 * Hospeda as fontes no próprio projeto (sem Google Fonts).
 *
 *   npm i -D @fontsource/ibm-plex-sans @fontsource/fraunces @fontsource/instrument-serif
 *   node scripts/copy-fonts.mjs
 *
 * Copia os arquivos .woff2 (subconjunto "latin": português e inglês) de node_modules para public/fonts/
 * (nomes estáveis, sem hash) e gera src/fonts.css. Commite public/fonts e src/fonts.css.
 * Para mudar pesos ou estilos, edite a lista FONTS e rode de novo (lembre de ajustar os <link rel="preload"> do index.html).
 */
import { copyFileSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const FONTS = [
  { pkg: 'ibm-plex-sans', family: 'IBM Plex Sans', faces: [[400, 'normal'], [500, 'normal'], [600, 'normal'], [700, 'normal']] },
  { pkg: 'fraunces', family: 'Fraunces', faces: [[400, 'normal'], [600, 'normal'], [400, 'italic']] },
  { pkg: 'instrument-serif', family: 'Instrument Serif', faces: [[400, 'normal'], [400, 'italic']] },
];
// Faixa de caracteres do subconjunto "latin" (a mesma do Google Fonts). Setas como → e ↗ usam a fonte do sistema.
const RANGE = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';

const OUT = join('public', 'fonts');
mkdirSync(OUT, { recursive: true });

let css = '/* Gerado por scripts/copy-fonts.mjs: não edite à mão. Fontes com licença OFL (veja public/fonts/*-LICENSE.txt). */\n';
const faltando = [];
const copiados = [];

for (const f of FONTS) {
  const dir = join('node_modules', '@fontsource', f.pkg);
  for (const [peso, estilo] of f.faces) {
    const nome = `${f.pkg}-latin-${peso}-${estilo}.woff2`;
    const origem = join(dir, 'files', nome);
    if (!existsSync(origem)) { faltando.push(origem); continue; }
    copyFileSync(origem, join(OUT, nome));
    copiados.push([nome, statSync(origem).size]);
    css += `@font-face{font-family:'${f.family}';font-style:${estilo};font-weight:${peso};font-display:swap;src:url('/fonts/${nome}') format('woff2');unicode-range:${RANGE}}\n`;
  }
  if (existsSync(join(dir, 'LICENSE'))) copyFileSync(join(dir, 'LICENSE'), join(OUT, `${f.pkg}-LICENSE.txt`));
}

if (faltando.length) {
  console.error('Arquivos de fonte não encontrados:\n  ' + faltando.join('\n  '));
  const pacotes = FONTS.map((f) => '@fontsource/' + f.pkg).join(' ');
  console.error(`\nInstale os pacotes e rode de novo:\n  npm i -D ${pacotes}\n  node scripts/copy-fonts.mjs`);
  for (const f of FONTS) {
    const files = join('node_modules', '@fontsource', f.pkg, 'files');
    if (existsSync(files)) console.error(`\nArquivos disponíveis em ${files} (primeiros 8):\n  ` + readdirSync(files).filter((x) => x.endsWith('.woff2')).slice(0, 8).join('\n  '));
  }
  process.exit(1);
}

writeFileSync(join('src', 'fonts.css'), css);
const total = copiados.reduce((s, [, t]) => s + t, 0);
console.log(copiados.map(([n, t]) => `  ${n}  ${(t / 1024).toFixed(1)} KB`).join('\n'));
console.log(`\n${copiados.length} fontes copiadas para ${OUT} (${(total / 1024).toFixed(0)} KB) e src/fonts.css gerado.`);
