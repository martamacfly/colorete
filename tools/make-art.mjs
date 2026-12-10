// Genera el icono (icons/icon.svg) y el banner (img/banner.svg) de Colorete.
// Los PNG se sacan después con un navegador sin ventana: ver tools/render-art.sh
import { writeFileSync, mkdirSync } from 'node:fs';
import { DRAWINGS, renderSVG } from '../js/drawings.js';

const ICON_BODY = `
  <defs>
    <linearGradient id="icbg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ffb35c"/>
      <stop offset="1" stop-color="#ff5f6d"/>
    </linearGradient>
  </defs>
  <rect width="512" height="512" rx="112" fill="url(#icbg)"/>
  <path d="M256 84c108 0 186 70 186 158 0 58-48 76-88 69-31-5-48 15-38 42 15 38-6 75-64 75-104 0-176-75-176-171S150 84 256 84z"
        fill="#fff8ef" stroke="#2d2a32" stroke-width="10" stroke-linejoin="round"/>
  <circle cx="318" cy="318" r="30" fill="#ff8a62" stroke="#2d2a32" stroke-width="10"/>
  <circle cx="168" cy="218" r="36" fill="#e63946" stroke="#2d2a32" stroke-width="8"/>
  <circle cx="246" cy="160" r="36" fill="#ffd23f" stroke="#2d2a32" stroke-width="8"/>
  <circle cx="332" cy="176" r="36" fill="#6aa51d" stroke="#2d2a32" stroke-width="8"/>
  <circle cx="160" cy="312" r="36" fill="#1982c4" stroke="#2d2a32" stroke-width="8"/>
  <circle cx="232" cy="386" r="36" fill="#7b2cbf" stroke="#2d2a32" stroke-width="8"/>
  <g transform="translate(404 404) rotate(-45)" stroke="#2d2a32" stroke-width="9" stroke-linejoin="round">
    <path d="M-30 -40 L-30 90 Q-30 104 -16 104 L16 104 Q30 104 30 90 L30 -40 Z" fill="#4cc9f0"/>
    <path d="M-30 -40 L0 -112 L30 -40 Z" fill="#f6dcb4"/>
    <path d="M-11 -86 L0 -112 L11 -86 Z" fill="#4cc9f0"/>
    <path d="M-30 30 L30 30" fill="none"/>
  </g>`;

const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">${ICON_BODY}</svg>\n`;

// Pinta los rellenos blancos de un dibujo con una lista de colores.
function colorize(svg, colors) {
  let i = 0;
  return svg.replace(/fill="#fff"/g, () => `fill="${colors[i++ % colors.length]}"`);
}

function card(id, colors, x, y, size, angle) {
  const d = DRAWINGS.find((dr) => dr.id === id);
  const inner = colorize(renderSVG(d), colors).replace('<svg ', `<svg x="18" y="18" width="${size - 36}" height="${size - 36}" `);
  return `<g transform="translate(${x} ${y}) rotate(${angle} ${size / 2} ${size / 2})">
    <rect width="${size}" height="${size}" rx="28" fill="#fff" filter="url(#sh)"/>${inner}</g>`;
}

const letters = 'Colorete'.split('');
const letterColors = ['#e63946', '#f77f00', '#e9b10a', '#6aa51d', '#2a9d8f', '#1982c4', '#7b2cbf', '#d63384'];
const title = letters.map((l, i) => `<tspan fill="${letterColors[i]}">${l}</tspan>`).join('');

const pill = (x, w, text) => `<g transform="translate(${x} 440)">
  <rect width="${w}" height="56" rx="28" fill="#fff" stroke="#f0dcc8" stroke-width="3"/>
  <text x="${w / 2}" y="37" text-anchor="middle" font-size="26" font-weight="700" fill="#2d2a32">${text}</text></g>`;

const banner = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 640" width="1280" height="640"
  font-family="'Segoe UI', 'SF Pro Rounded', 'Nunito', system-ui, sans-serif">
  <defs>
    <filter id="sh" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="8" stdDeviation="12" flood-color="#7a4a20" flood-opacity="0.18"/>
    </filter>
  </defs>
  <rect width="1280" height="640" fill="#fff6ec"/>
  <circle cx="-30" cy="40" r="170" fill="#ffd23f" opacity="0.28"/>
  <circle cx="1290" cy="620" r="220" fill="#4cc9f0" opacity="0.22"/>
  <circle cx="620" cy="690" r="140" fill="#ff8fab" opacity="0.22"/>
  <circle cx="1120" cy="-20" r="120" fill="#b5e48c" opacity="0.35"/>
  <svg x="70" y="150" width="240" height="240" viewBox="0 0 512 512">${ICON_BODY}</svg>
  <text x="340" y="300" font-size="124" font-weight="900" letter-spacing="2">${title}</text>
  <text x="346" y="372" font-size="40" font-weight="600" fill="#5b5560">Dibujos para colorear en tablet</text>
  ${pill(346, 200, '30 dibujos')}${pill(562, 190, '3 niveles')}${pill(768, 270, 'Convierte tus fotos')}
  ${card('mariposa', ['#c77dff', '#4cc9f0', '#ffd23f', '#ff6b6b', '#ff8fab', '#b5e48c'], 1010, 70, 230, 8)}
  ${card('sol', ['#ffb703', '#fb8500', '#ffb703', '#fb8500', '#ffb703', '#fb8500', '#ffb703', '#fb8500', '#ffb703', '#fb8500', '#ffb703', '#fb8500', '#ffe066'], 1050, 330, 190, -7)}
</svg>\n`;

mkdirSync(new URL('../img/', import.meta.url), { recursive: true });
writeFileSync(new URL('../icons/icon.svg', import.meta.url), icon);
writeFileSync(new URL('../img/banner.svg', import.meta.url), banner);
console.log('icon.svg y banner.svg generados');
