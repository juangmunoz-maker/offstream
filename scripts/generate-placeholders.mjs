// GENERADOR DE IMÁGENES DE REFERENCIA (se ejecuta una sola vez: node scripts/generate-placeholders.mjs).
// Dibuja siluetas SVG de hoodies, joggers y camisetas, y las guarda en public/products/.
// Corre en Node (no en el navegador), por eso usa "node:fs" para escribir archivos.

import { mkdirSync, writeFileSync } from "node:fs";

const outDir = new URL("../public/products/", import.meta.url);
mkdirSync(outDir, { recursive: true });

// Siluetas simples. Cuando tengas fotos reales, reemplaza los archivos
// de /public/products/ con el mismo nombre (o cambia image_url en products.json).
const shapes = {
  hoodie: (c, l) => `
    <path d="M290 210 L190 250 L100 560 L180 585 L230 400 L230 790 L570 790 L570 400 L620 585 L700 560 L610 250 L510 210 Z" fill="${c}"/>
    <path d="M290 210 Q300 105 400 95 Q500 105 510 210 Q400 300 290 210Z" fill="${c}" stroke="${l}" stroke-width="3"/>
    <path d="M300 620 L500 620 L535 735 L265 735 Z" fill="none" stroke="${l}" stroke-width="3"/>
    <path d="M230 760 H570" stroke="${l}" stroke-width="3"/>
    <path d="M370 270 V360 M430 270 V360" stroke="${l}" stroke-width="4" stroke-linecap="round"/>`,
  jogger: (c, l) => `
    <path d="M270 150 H530 L610 850 H420 L400 400 L380 850 H190 Z" fill="${c}" stroke="${l}" stroke-width="3"/>
    <rect x="270" y="150" width="260" height="55" fill="none" stroke="${l}" stroke-width="3"/>
    <path d="M370 205 V290 M430 205 V290" stroke="${l}" stroke-width="4" stroke-linecap="round"/>
    <path d="M196 800 H382 M418 800 H604" stroke="${l}" stroke-width="3"/>`,
  tee: (c, l) => `
    <path d="M300 200 Q400 275 500 200 L600 235 L690 360 L610 415 L560 355 L560 800 L240 800 L240 355 L190 415 L110 360 L200 235 Z" fill="${c}" stroke="${l}" stroke-width="3"/>
    <path d="M300 200 Q400 275 500 200" fill="none" stroke="${l}" stroke-width="8"/>`,
};

// [archivo, forma, color de prenda, ¿es oscura?, color de fondo]
const items = [
  ["hoodie-01", "hoodie", "#1c1b1a", true, "#ece9e3"],
  ["hoodie-02", "hoodie", "#f9f8f5", false, "#e4e0d8"],
  ["hoodie-03", "hoodie", "#8f8a82", true, "#efece6"],
  ["hoodie-04", "hoodie", "#3a3835", true, "#e9e6e0"],
  ["jogger-01", "jogger", "#1c1b1a", true, "#e9e6e0"],
  ["jogger-02", "jogger", "#b9b1a5", false, "#efece6"],
  ["jogger-03", "jogger", "#8f8a82", true, "#ece9e3"],
  ["tee-01", "tee", "#f9f8f5", false, "#e4e0d8"],
  ["tee-02", "tee", "#1c1b1a", true, "#efece6"],
  ["tee-03", "tee", "#d8d1c4", false, "#ece9e3"],
];

for (const [file, shape, color, dark, bg] of items) {
  const line = dark ? "rgba(255,255,255,0.22)" : "rgba(0,0,0,0.22)";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000" role="img" aria-label="${file}">
  <rect width="800" height="1000" fill="${bg}"/>
  <ellipse cx="400" cy="880" rx="230" ry="18" fill="rgba(0,0,0,0.06)"/>
  ${shapes[shape](color, line)}
  <text x="400" y="945" text-anchor="middle" font-family="Arial, sans-serif" font-size="20" letter-spacing="10" fill="rgba(0,0,0,0.35)">OFFSTREAM</text>
</svg>`;
  writeFileSync(new URL(`${file}.svg`, outDir), svg);
}

console.log(`Listo: ${items.length} imágenes en public/products/`);
