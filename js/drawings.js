// Dibujos para colorear de Colorete.
// Todos usan un viewBox de 600x600. Las formas con fill="#fff" tapan lo que
// queda detrás (al procesar las líneas, el blanco se vuelve transparente).

const WH = '#fff';
const BK = '#000';

const rad = (d) => (d * Math.PI) / 180;
const n2 = (v) => +v.toFixed(2);
// Punto en coordenadas polares: ángulo 0 = arriba, sentido horario.
const pol = (r, a, cx = 0, cy = 0) => [n2(cx + r * Math.sin(rad(a))), n2(cy - r * Math.cos(rad(a)))];
const pts = (list) => list.map((p) => p.join(',')).join(' ');
const around = (n, fn, offset = 0) =>
  Array.from({ length: n }, (_, i) => fn(offset + (i * 360) / n, i)).join('');
const rot = (a, inner, cx = 300, cy = 300) =>
  `<g transform="translate(${cx} ${cy}) rotate(${n2(a)})">${inner}</g>`;
const circle = (cx, cy, r, fill) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}"${fill ? ` fill="${fill}"` : ''}/>`;
const ellipse = (cx, cy, rx, ry, fill, extra = '') =>
  `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"${fill ? ` fill="${fill}"` : ''}${extra}/>`;
const path = (d, fill) => `<path d="${d}"${fill ? ` fill="${fill}"` : ''}/>`;
const poly = (list, fill) => `<polygon points="${pts(list)}"${fill ? ` fill="${fill}"` : ''}/>`;
const mirror = (inner) => `<g transform="matrix(-1 0 0 1 600 0)">${inner}</g>`;

function star(cx, cy, R, r = R * 0.45, fill = WH) {
  const p = [];
  for (let i = 0; i < 10; i++) p.push(pol(i % 2 ? r : R, i * 36, cx, cy));
  return poly(p, fill);
}

const cloud = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})">${path(
    'M10 60 Q0 20 40 20 Q55 -15 95 5 Q125 -10 135 25 Q165 30 155 60 Z',
    WH
  )}</g>`;

// ---------------------------------------------------------------- FÁCIL

function sol() {
  const rays = around(12, (a) => poly([pol(115, a - 12, 300, 300), pol(255, a, 300, 300), pol(115, a + 12, 300, 300)], WH));
  return (
    rays +
    circle(300, 300, 135, WH) +
    circle(255, 270, 15, BK) +
    circle(345, 270, 15, BK) +
    circle(215, 325, 20) +
    circle(385, 325, 20) +
    path('M235 330 Q300 395 365 330')
  );
}

function casa() {
  return (
    cloud(40, 70) +
    cloud(420, 40, 0.8) +
    path('M380 181.6 L380 140 L425 140 L425 221.8') +
    poly([[110, 280], [300, 110], [490, 280]], WH) +
    circle(300, 215, 28) +
    '<rect x="140" y="280" width="320" height="240" fill="#fff"/>' +
    path('M265 520 L265 430 Q300 385 335 430 L335 520') +
    circle(320, 470, 6, BK) +
    '<rect x="175" y="330" width="70" height="70"/>' +
    path('M210 330 L210 400 M175 365 L245 365') +
    '<rect x="355" y="330" width="70" height="70"/>' +
    path('M390 330 L390 400 M355 365 L425 365') +
    path('M30 520 L570 520')
  );
}

function pez() {
  return (
    circle(90, 180, 14) +
    circle(62, 128, 10) +
    circle(96, 88, 7) +
    path('M450 300 L545 205 Q515 300 545 395 Z', WH) +
    path('M235 225 Q290 105 385 245 Z', WH) +
    path('M255 380 Q300 465 345 385 Z', WH) +
    path('M120 300 C180 170 400 170 450 300 C400 430 180 430 120 300 Z', WH) +
    path('M255 235 Q225 300 255 365') +
    circle(195, 280, 26) +
    circle(200, 280, 11, BK) +
    path('M132 318 Q148 330 165 320')
  );
}

function flor() {
  const petals = around(6, (a) => {
    const [x, y] = pol(100, a, 300, 220);
    return circle(x, y, 52, WH);
  });
  return (
    path('M292 270 L292 445 M308 270 L308 445') +
    path('M292 400 Q230 340 185 375 Q235 430 292 400 Z', WH) +
    path('M308 360 Q370 300 415 335 Q365 390 308 360 Z', WH) +
    petals +
    circle(300, 220, 62, WH) +
    circle(278, 208, 9, BK) +
    circle(322, 208, 9, BK) +
    path('M275 238 Q300 260 325 238') +
    poly([[220, 470], [380, 470], [360, 570], [240, 570]], WH) +
    '<rect x="205" y="440" width="190" height="38" rx="8" fill="#fff"/>'
  );
}

// ---------------------------------------------------------------- MEDIO

function gato() {
  const yarnClip = `<clipPath id="gato-yarn"><circle cx="120" cy="505" r="55"/></clipPath>`;
  return {
    defs: yarnClip,
    body:
      path('M400 500 C520 500 545 380 490 335 C470 322 450 342 468 362 C500 405 470 455 400 455 Z', WH) +
      ellipse(300, 430, 120, 110, WH) +
      path('M245 345 Q300 500 355 345 Z', WH) +
      path('M170 525 Q220 570 265 548') +
      circle(120, 505, 55, WH) +
      `<g clip-path="url(#gato-yarn)">${path(
        'M60 470 Q120 520 180 470 M60 500 Q120 550 180 500 M70 540 Q120 580 175 535 M90 445 Q140 500 120 570 M130 445 Q175 500 160 570'
      )}</g>` +
      circle(120, 505, 55) +
      ellipse(255, 532, 42, 26, WH) +
      ellipse(345, 532, 42, 26, WH) +
      path('M240 520 L240 545 M255 518 L255 548 M270 520 L270 545 M330 520 L330 545 M345 518 L345 548 M360 520 L360 545') +
      poly([[212, 215], [222, 105], [287, 160]], WH) +
      poly([[388, 215], [378, 105], [313, 160]], WH) +
      poly([[228, 185], [233, 132], [265, 160]]) +
      poly([[372, 185], [367, 132], [335, 160]]) +
      circle(300, 240, 95, WH) +
      ellipse(262, 228, 17, 24, WH) +
      ellipse(338, 228, 17, 24, WH) +
      ellipse(265, 232, 6, 14, BK) +
      ellipse(341, 232, 6, 14, BK) +
      poly([[286, 266], [314, 266], [300, 281]], BK) +
      path('M300 281 Q300 300 280 300 M300 281 Q300 300 320 300') +
      path('M240 275 L175 262 M240 288 L175 296 M360 275 L425 262 M360 288 L425 296') +
      circle(300, 343, 17, WH) +
      path('M287 345 L313 345'),
  };
}

function coche() {
  const sunRays = around(8, (a) => {
    const [x1, y1] = pol(52, a, 90, 100);
    const [x2, y2] = pol(72, a, 90, 100);
    return path(`M${x1} ${y1} L${x2} ${y2}`);
  });
  const wheel = (cx) => circle(cx, 420, 55, WH) + circle(cx, 420, 28, WH) + circle(cx, 420, 9, BK);
  return (
    sunRays +
    circle(90, 100, 40, WH) +
    cloud(330, 60, 0.9) +
    path(
      'M70 420 L70 340 Q75 320 100 315 L170 310 L230 230 Q240 220 260 220 L400 220 Q420 220 432 235 L490 310 L530 318 Q550 322 550 345 L550 420 Z',
      WH
    ) +
    path('M190 310 L245 240 L315 240 L315 310 Z') +
    path('M335 240 L405 240 Q412 240 418 248 L465 310 L335 310 Z') +
    path('M325 220 L325 420') +
    '<rect x="270" y="330" width="30" height="10" rx="5"/>' +
    '<rect x="345" y="330" width="30" height="10" rx="5"/>' +
    ellipse(532, 352, 11, 16, WH) +
    '<rect x="70" y="340" width="16" height="26" fill="#fff"/>' +
    '<rect x="50" y="395" width="60" height="25" rx="8" fill="#fff"/>' +
    '<rect x="510" y="395" width="60" height="25" rx="8" fill="#fff"/>' +
    wheel(170) +
    wheel(450) +
    path('M20 475 L580 475')
  );
}

function cohete() {
  const bodyD = 'M300 60 C370 130 380 230 370 400 L230 400 C220 230 230 130 300 60 Z';
  return {
    defs: `<clipPath id="cohete-body"><path d="${bodyD}"/></clipPath>`,
    body:
      star(480, 90, 30) +
      star(540, 250, 22) +
      star(80, 330, 26) +
      star(150, 520, 20) +
      star(500, 470, 28) +
      star(420, 180, 14) +
      ellipse(115, 135, 95, 24, null, ' transform="rotate(-20 115 135)"') +
      circle(115, 135, 55, WH) +
      path('M45 160 Q115 175 185 110') +
      path('M235 300 L165 400 L165 455 L235 405 Z', WH) +
      path('M365 300 L435 400 L435 455 L365 405 Z', WH) +
      path('M260 430 Q262 505 300 565 Q338 505 340 430 Z', WH) +
      path('M280 430 Q284 485 300 525 Q316 485 320 430 Z', WH) +
      '<rect x="252" y="398" width="96" height="34" rx="6" fill="#fff"/>' +
      path(bodyD, WH) +
      `<g clip-path="url(#cohete-body)">${path('M200 150 Q300 175 400 150 M200 320 L400 320 M200 350 L400 350')}</g>` +
      path(bodyD) +
      path('M300 400 L300 300') +
      circle(300, 230, 42, WH) +
      circle(300, 230, 29),
  };
}

function mariposa() {
  const bodyClip = `<clipPath id="mari-body"><ellipse cx="300" cy="330" rx="18" ry="110"/></clipPath>`;
  const half =
    path('M300 260 C230 110 80 70 75 170 C70 265 200 295 300 295 Z', WH) +
    path('M300 295 C200 300 115 360 155 450 C195 525 290 425 300 320 Z', WH) +
    circle(150, 178, 40, WH) +
    circle(150, 178, 18) +
    circle(228, 238, 20) +
    circle(102, 245, 14) +
    ellipse(200, 408, 30, 40, WH, ' transform="rotate(-25 200 408)"') +
    circle(250, 345, 12) +
    path('M290 272 Q260 205 230 100') +
    circle(228, 96, 11, WH);
  return {
    defs: bodyClip,
    body:
      half +
      mirror(half) +
      ellipse(300, 330, 18, 110, WH) +
      `<g clip-path="url(#mari-body)">${path('M270 270 L330 270 M270 305 L330 305 M270 340 L330 340 M270 375 L330 375 M270 410 L330 410')}</g>` +
      ellipse(300, 330, 18, 110) +
      circle(300, 200, 28, WH) +
      circle(290, 195, 5, BK) +
      circle(310, 195, 5, BK) +
      path('M290 210 Q300 218 310 210'),
  };
}

// ---------------------------------------------------------------- DIFÍCIL

function mandalaFlor() {
  const small = 'M0 -150 C35 -175 30 -215 0 -238 C-30 -215 -35 -175 0 -150 Z';
  const big = 'M0 -140 C62 -180 46 -242 0 -282 C-46 -242 -62 -180 0 -140 Z';
  const vein = 'M0 -168 C24 -196 20 -232 0 -258 C-20 -232 -24 -196 0 -168 Z';
  const mid = 'M0 -95 C28 -115 25 -150 0 -166 C-25 -150 -28 -115 0 -95 Z';
  const inner = 'M0 -35 C40 -55 45 -90 0 -99 C-45 -90 -40 -55 0 -35 Z';
  return (
    around(12, (a) => rot(a, `<path d="${small}" fill="#fff"/>`), 15) +
    around(12, (a) => rot(a, `<path d="${big}" fill="#fff"/><path d="${vein}"/>`)) +
    around(24, (a) => {
      const [x, y] = pol(172, a, 300, 300);
      return circle(x, y, 20, WH);
    }) +
    circle(300, 300, 168, WH) +
    around(16, (a) => rot(a, `<path d="${mid}" fill="#fff"/><path d="M0 -110 L0 -150"/>`)) +
    around(16, (a) => {
      const [x, y] = pol(150, a, 300, 300);
      return circle(x, y, 7, WH);
    }, 11.25) +
    circle(300, 300, 100, WH) +
    around(8, (a) => rot(a, `<path d="${inner}" fill="#fff"/><path d="M0 -50 L0 -85"/>`)) +
    circle(300, 300, 40, WH) +
    circle(300, 300, 22) +
    around(8, (a) => {
      const [x, y] = pol(31, a, 300, 300);
      return circle(x, y, 4, BK);
    }, 22.5)
  );
}

function mandalaGeo() {
  const C = 300;
  const tri = around(24, (a) => poly([pol(215, a - 7.5, C, C), pol(282, a, C, C), pol(215, a + 7.5, C, C)], WH));
  const sq1 = poly([0, 90, 180, 270].map((a) => pol(205, a, C, C)));
  const sq2 = poly([45, 135, 225, 315].map((a) => pol(205, a, C, C)));
  const ringCircles = around(12, (a) => {
    const [x, y] = pol(115, a, C, C);
    return circle(x, y, 32);
  });
  const hex = (r, off) => poly(Array.from({ length: 6 }, (_, i) => pol(r, off + i * 60, C, C)), WH);
  const tri1 = poly([0, 120, 240].map((a) => pol(78, a, C, C)));
  const tri2 = poly([60, 180, 300].map((a) => pol(78, a, C, C)));
  return (
    circle(C, C, 285, WH) +
    tri +
    circle(C, C, 215, WH) +
    sq1 +
    sq2 +
    circle(C, C, 145, WH) +
    ringCircles +
    hex(80, 30) +
    tri1 +
    tri2 +
    circle(C, C, 30, WH) +
    circle(C, C, 12) +
    around(8, (a) => {
      const [x, y] = pol(250, a, C, C);
      return circle(x, y, 9, WH);
    }, 22.5)
  );
}

function pezEscamas() {
  const bodyD = 'M60 300 C150 100 430 100 480 300 C430 500 150 500 60 300 Z';
  const tailD = 'M470 300 L575 190 Q540 300 575 410 Z';
  const topFin = 'M190 210 Q240 40 400 205 Z';
  const botFin = 'M215 410 Q260 545 365 405 Z';
  let scales = '';
  let col = 0;
  for (let x = 480; x >= 120; x -= 26, col++) {
    for (let y = col % 2 ? 100 : 74; y <= 520; y += 52) scales += circle(x, y, 26, WH);
  }
  const rays = (cx, cy, from, to, step, len) => {
    let s = '';
    for (let a = from; a <= to; a += step) {
      const [x, y] = pol(len, a, cx, cy);
      s += `M${cx} ${cy} L${x} ${y} `;
    }
    return path(s);
  };
  return {
    defs:
      `<clipPath id="pe-body"><path d="${bodyD}"/></clipPath>` +
      `<clipPath id="pe-tail"><path d="${tailD}"/></clipPath>` +
      `<clipPath id="pe-top"><path d="${topFin}"/></clipPath>` +
      `<clipPath id="pe-bot"><path d="${botFin}"/></clipPath>`,
    body:
      circle(40, 150, 14) +
      circle(70, 95, 9) +
      circle(40, 60, 6) +
      circle(540, 520, 16) +
      circle(560, 470, 9) +
      path(tailD, WH) +
      `<g clip-path="url(#pe-tail)">${rays(470, 300, 50, 130, 13, 140)}</g>` +
      path(tailD) +
      path(topFin, WH) +
      `<g clip-path="url(#pe-top)">${rays(295, 215, -60, 60, 15, 200)}</g>` +
      path(topFin) +
      path(botFin, WH) +
      `<g clip-path="url(#pe-bot)">${rays(290, 405, 125, 235, 18, 160)}</g>` +
      path(botFin) +
      path(bodyD, WH) +
      `<g clip-path="url(#pe-body)">${scales}${path('M30 90 L175 90 Q235 300 175 510 L30 510 Z', WH)}${path(
        'M150 160 Q195 300 150 440'
      )}</g>` +
      path(bodyD) +
      circle(125, 268, 24, WH) +
      circle(130, 268, 10, BK) +
      path('M68 312 Q85 322 98 306'),
  };
}

function mosaico() {
  const s = 46;
  const w = Math.sqrt(3) * s;
  let cells = '';
  let row = 0;
  for (let y = 10; y <= 600; y += 1.5 * s, row++) {
    let colI = 0;
    for (let x = row % 2 ? w / 2 - 20 : -20; x <= 640; x += w, colI++) {
      const cx = n2(x);
      const cy = n2(y);
      const verts = Array.from({ length: 6 }, (_, i) => pol(s, i * 60, cx, cy));
      cells += poly(verts, WH);
      if ((row + colI) % 2 === 0) {
        cells += path(verts.map(([vx, vy]) => `M${cx} ${cy} L${vx} ${vy}`).join(' '));
        cells += circle(cx, cy, 17, WH);
      } else {
        cells += poly(Array.from({ length: 6 }, (_, i) => pol(28, 30 + i * 60, cx, cy)));
        cells += circle(cx, cy, 7, BK);
      }
    }
  }
  return {
    defs: '<clipPath id="mos-frame"><rect x="30" y="30" width="540" height="540" rx="40"/></clipPath>',
    body: `<g clip-path="url(#mos-frame)">${cells}</g><rect x="30" y="30" width="540" height="540" rx="40"/>`,
  };
}

// ---------------------------------------------------------------- catálogo

export const LEVELS = {
  facil: { name: 'Fácil', stars: 1, stroke: 7 },
  medio: { name: 'Medio', stars: 2, stroke: 4.5 },
  dificil: { name: 'Difícil', stars: 3, stroke: 2.8 },
};

export const DRAWINGS = [
  { id: 'sol', name: 'Sol', level: 'facil', make: sol },
  { id: 'casa', name: 'Casa', level: 'facil', make: casa },
  { id: 'pez', name: 'Pez', level: 'facil', make: pez },
  { id: 'flor', name: 'Flor', level: 'facil', make: flor },
  { id: 'gato', name: 'Gato', level: 'medio', make: gato },
  { id: 'coche', name: 'Coche', level: 'medio', make: coche },
  { id: 'cohete', name: 'Cohete', level: 'medio', make: cohete },
  { id: 'mariposa', name: 'Mariposa', level: 'medio', make: mariposa },
  { id: 'mandala-flor', name: 'Mandala flor', level: 'dificil', make: mandalaFlor },
  { id: 'mandala-geo', name: 'Mandala geométrico', level: 'dificil', make: mandalaGeo },
  { id: 'pez-escamas', name: 'Pez de escamas', level: 'dificil', make: pezEscamas },
  { id: 'mosaico', name: 'Mosaico', level: 'dificil', make: mosaico },
];

export function getDrawing(id) {
  return DRAWINGS.find((d) => d.id === id);
}

/** Devuelve el SVG completo. size = ancho/alto en píxeles (para rasterizar nítido). */
export function renderSVG(drawing, size) {
  const out = drawing.make();
  const { defs = '', body } = typeof out === 'string' ? { body: out } : out;
  const stroke = LEVELS[drawing.level].stroke;
  const dims = size ? ` width="${size}" height="${size}"` : '';
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"${dims}>` +
    `<defs>${defs}</defs>` +
    `<g fill="none" stroke="#000" stroke-width="${stroke}" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`
  );
}
