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
    circle(140, 232, 12) +
    ellipse(200, 408, 30, 40, WH, ' transform="rotate(-25 200 408)"') +
    circle(250, 345, 12) +
    path('M292 188 Q262 140 232 106') +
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

// ---------------------------------------------------------------- utilidades extra

// Traslada, escala y gira un trazado escrito solo con pares de coordenadas (M, L, C, Q, Z).
function tp(d, cx, cy, s, a = 0) {
  const re = /-?\d*\.?\d+/g;
  const nums = d.match(re).map(Number);
  const c = Math.cos(rad(a));
  const sn = Math.sin(rad(a));
  const out = [];
  for (let i = 0; i < nums.length; i += 2) {
    const x = nums[i];
    const y = nums[i + 1];
    out.push(n2(cx + s * (x * c - y * sn)), n2(cy + s * (x * sn + y * c)));
  }
  let k = 0;
  return d.replace(re, () => out[k++]);
}

// Generador pseudoaleatorio con semilla: el dibujo sale igual siempre.
function rng(seed) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rect = (x, y, w, h, fill, rx = 0) =>
  `<rect x="${n2(x)}" y="${n2(y)}" width="${n2(w)}" height="${n2(h)}"${rx ? ` rx="${rx}"` : ''}${fill ? ` fill="${fill}"` : ''}/>`;

const HEART = 'M0 0.9 C-0.6 0.5 -1 0.1 -0.85 -0.35 C-0.7 -0.8 -0.15 -0.75 0 -0.35 C0.15 -0.75 0.7 -0.8 0.85 -0.35 C1 0.1 0.6 0.5 0 0.9 Z';
const DROP = 'M0 -1 C0.6 -0.2 0.7 0.3 0.5 0.6 C0.3 0.95 -0.3 0.95 -0.5 0.6 C-0.7 0.3 -0.6 -0.2 0 -1 Z';

function sun(cx, cy, r) {
  const rays = around(8, (a) => {
    const [x1, y1] = pol(r + 10, a, cx, cy);
    const [x2, y2] = pol(r + 28, a, cx, cy);
    return path(`M${x1} ${y1} L${x2} ${y2}`);
  });
  return rays + circle(cx, cy, r, WH);
}

// ---------------------------------------------------------------- FÁCIL (nuevos)

function corazon() {
  return (
    path(tp(HEART, 105, 115, 52, -15), WH) +
    path(tp(HEART, 505, 105, 44, 15), WH) +
    path(tp(HEART, 515, 495, 40, 10), WH) +
    path(tp(HEART, 85, 490, 34, -10), WH) +
    path(tp(HEART, 300, 320, 230), WH) +
    circle(242, 300, 16, BK) +
    circle(358, 300, 16, BK) +
    circle(200, 352, 20) +
    circle(400, 352, 20) +
    path('M255 360 Q300 405 345 360')
  );
}

function estrella() {
  return (
    star(90, 95, 40) +
    star(520, 110, 32) +
    star(515, 505, 36) +
    star(90, 500, 28) +
    star(300, 325, 240, 112) +
    circle(265, 310, 14, BK) +
    circle(335, 310, 14, BK) +
    circle(240, 345, 14) +
    circle(360, 345, 14) +
    path('M272 350 Q300 375 328 350')
  );
}

function manzana() {
  return (
    path('M292 205 Q286 150 308 104 L324 111 Q305 155 309 205 Z', WH) +
    path('M318 150 Q380 88 442 118 Q392 182 318 150 Z', WH) +
    path('M332 147 Q382 124 428 121') +
    path('M300 205 C250 160 140 170 130 290 C120 420 220 525 300 492 C380 525 480 420 470 290 C460 170 350 160 300 205 Z', WH) +
    path('M180 285 Q188 235 228 215') +
    circle(250, 330, 14, BK) +
    circle(350, 330, 14, BK) +
    path('M270 380 Q300 405 330 380')
  );
}

function globos() {
  const knot = (cx, y) => poly([[cx - 11, y + 16], [cx + 11, y + 16], [cx, y - 4]], WH);
  const b = [
    [180, 185, 75, 92],
    [420, 180, 75, 92],
    [300, 250, 82, 100],
  ];
  let s = '';
  for (const [cx, cy, , ry] of b) s += path(`M${cx} ${cy + ry + 16} Q${(cx + 300) / 2 + 30} ${cy + ry + 120} 300 520`);
  for (const [cx, cy, rx, ry] of b) {
    s += knot(cx, cy + ry) + ellipse(cx, cy, rx, ry, WH) + path(`M${cx - rx + 22} ${cy - 15} Q${cx - rx + 28} ${cy - ry + 35} ${cx - 18} ${cy - ry + 18}`);
  }
  s += poly([[300, 520], [255, 500], [255, 545]], WH) + poly([[300, 520], [345, 500], [345, 545]], WH) + circle(300, 520, 11, WH);
  return s;
}

function helado() {
  const cone = [[215, 320], [385, 320], [300, 565]];
  let waffle = '';
  for (let k = -300; k <= 300; k += 36) waffle += `M${215 + k} 300 L${515 + k} 600 M${385 - k} 300 L${85 - k} 600 `;
  return {
    defs: `<clipPath id="hel-cone"><polygon points="${pts(cone)}"/></clipPath>`,
    body:
      poly(cone, WH) +
      `<g clip-path="url(#hel-cone)">${path(waffle)}</g>` +
      poly(cone) +
      circle(300, 175, 70, WH) +
      path('M300 72 Q312 40 338 30') +
      circle(300, 95, 24, WH) +
      path(
        'M205 330 C195 230 255 190 300 190 C345 190 405 230 395 330 Q372 352 350 330 Q325 356 300 330 Q275 356 250 330 Q228 352 205 330 Z',
        WH
      ) +
      path('M250 250 L262 262 M330 235 L345 245 M290 280 L305 276 M355 285 L362 300 M235 295 L248 290'),
  };
}

function arcoiris() {
  let bands = '';
  for (const r of [230, 195, 160, 125]) bands += path(`M${300 - r} 430 A${r} ${r} 0 0 1 ${300 + r} 430`);
  const drops = [
    [70, 490], [120, 540], [160, 485], [440, 490], [490, 545], [535, 485],
  ].map(([x, y]) => path(tp(DROP, x, y, 18), WH)).join('');
  return (
    sun(510, 90, 38) +
    path('M80 120 Q95 105 110 120 Q125 105 140 120') +
    bands +
    path('M60 430 L540 430') +
    drops +
    cloud(15, 375, 1.25) +
    cloud(380, 375, 1.25)
  );
}

// ---------------------------------------------------------------- MEDIO (nuevos)

function tortuga() {
  const shellD = 'M110 400 C110 185 490 185 490 400 Z';
  const hex = Array.from({ length: 6 }, (_, i) => pol(52, 30 + i * 60, 300, 315));
  return {
    defs: `<clipPath id="tor-shell"><path d="${shellD}"/></clipPath>`,
    body:
      sun(90, 90, 40) +
      cloud(380, 60, 0.9) +
      ellipse(175, 435, 40, 32, WH) +
      ellipse(425, 435, 40, 32, WH) +
      poly([[115, 385], [55, 408], [118, 412]], WH) +
      path('M462 392 Q500 362 500 318 L545 326 Q548 380 482 404 Z', WH) +
      circle(530, 300, 48, WH) +
      circle(545, 290, 8, BK) +
      path('M530 322 Q550 330 565 315') +
      path(shellD, WH) +
      `<g clip-path="url(#tor-shell)">${poly(hex)}${hex
        .map(([x, y]) => {
          const [x2, y2] = [n2(300 + (x - 300) * 6), n2(315 + (y - 315) * 6)];
          return path(`M${x} ${y} L${x2} ${y2}`);
        })
        .join('')}</g>` +
      path(shellD) +
      path('M95 400 L505 400 Q505 432 475 432 L125 432 Q95 432 95 400 Z', WH) +
      path('M160 400 L160 432 M220 400 L220 432 M280 400 L280 432 M340 400 L340 432 M400 400 L400 432 M455 400 L455 432') +
      path('M20 475 L580 475'),
  };
}

function barco() {
  return (
    sun(90, 95, 42) +
    path('M400 90 Q415 75 430 90 Q445 75 460 90 M480 140 Q492 128 504 140 Q516 128 528 140') +
    rect(294, 70, 12, 340, WH) +
    poly([[306, 74], [306, 106], [356, 90]], WH) +
    poly([[312, 125], [312, 370], [480, 370]], WH) +
    path('M312 250 L397.7 250') +
    poly([[288, 150], [288, 370], [140, 370]], WH) +
    path('M288 270 L207.3 270') +
    path('M100 400 L500 400 L440 480 L160 480 Z', WH) +
    path('M115 420 L485 420') +
    circle(230, 448, 12) +
    circle(300, 448, 12) +
    circle(370, 448, 12) +
    path(
      'M0 465 Q50 445 100 465 Q150 485 200 465 Q250 445 300 465 Q350 485 400 465 Q450 445 500 465 Q550 485 600 465 L600 600 L0 600 Z',
      WH
    ) +
    path('M0 530 Q50 510 100 530 Q150 550 200 530 Q250 510 300 530 Q350 550 400 530 Q450 510 500 530 Q550 550 600 530')
  );
}

function buho() {
  let feathers = '';
  let row = 0;
  for (let y = 520; y >= 315; y -= 22, row++) {
    for (let x = row % 2 ? 182 : 200; x <= 420; x += 36) feathers += circle(x, y, 18, WH);
  }
  const ear = poly([[180, 195], [195, 88], [252, 165]], WH);
  const wing = path('M165 255 Q92 360 165 472 Q205 392 182 265 Z', WH);
  const eye = (x) => circle(x, 265, 58, WH) + circle(x, 265, 34, WH) + circle(x, 268, 16, BK);
  return {
    defs: '<clipPath id="buho-belly"><ellipse cx="300" cy="410" rx="92" ry="100"/></clipPath>',
    body:
      star(80, 80, 26) +
      star(520, 120, 20) +
      circle(500, 60, 30) +
      path('M20 515 Q300 495 580 520 L580 550 Q300 528 20 548 Z', WH) +
      ear +
      mirror(ear) +
      ellipse(300, 330, 150, 190, WH) +
      wing +
      mirror(wing) +
      ellipse(300, 410, 92, 100, WH) +
      `<g clip-path="url(#buho-belly)">${feathers}</g>` +
      ellipse(300, 410, 92, 100) +
      eye(240) +
      eye(360) +
      path('M188 200 Q240 178 300 215 Q360 178 412 200') +
      poly([[284, 302], [316, 302], [300, 338]], WH) +
      [245, 262, 279, 321, 338, 355].map((x) => ellipse(x, 520, 10, 18, WH)).join(''),
  };
}

function pulpo() {
  const tent = (d) => `<path d="${d}" stroke="#000" stroke-width="44"/><path d="${d}" stroke="#fff" stroke-width="35"/>`;
  return (
    circle(80, 90, 16) +
    circle(110, 50, 10) +
    circle(520, 80, 20) +
    circle(545, 140, 11) +
    tent('M200 300 C150 340 75 330 62 405') +
    tent('M400 300 C450 340 525 330 538 405') +
    tent('M230 320 C200 420 120 400 110 480 C105 530 150 545 160 515') +
    tent('M370 320 C400 420 480 400 490 480 C495 530 450 545 440 515') +
    tent('M270 330 C260 430 210 470 225 545') +
    tent('M330 330 C340 430 390 470 375 545') +
    ellipse(300, 230, 135, 145, WH) +
    circle(240, 140, 14) +
    circle(330, 118, 18) +
    circle(385, 172, 10) +
    ellipse(255, 232, 22, 30, WH) +
    ellipse(345, 232, 22, 30, WH) +
    circle(258, 240, 11, BK) +
    circle(348, 240, 11, BK) +
    circle(215, 285, 16) +
    circle(385, 285, 16) +
    path('M270 295 Q300 320 330 295')
  );
}

function castillo() {
  const keep = (() => {
    const x = 200, y = 210, w = 200, yb = 540, n = 5, c = 24;
    const u = w / (2 * n - 1);
    let d = `M${x} ${yb} L${x} ${y}`;
    for (let i = 0; i < n; i++) {
      d += ` L${n2(x + u * (2 * i + 1))} ${y}`;
      if (i < n - 1) d += ` L${n2(x + u * (2 * i + 1))} ${y + c} L${n2(x + u * (2 * i + 2))} ${y + c} L${n2(x + u * (2 * i + 2))} ${y}`;
    }
    return d + ` L${x + w} ${yb} Z`;
  })();
  const tower = (x) =>
    rect(x, 160, 120, 380, WH) +
    path(`M${x + 60} 52 L${x + 60} 14`) +
    poly([[x + 60, 14], [x + 60, 40], [x + 98, 27]], WH) +
    poly([[x - 12, 162], [x + 60, 50], [x + 132, 162]], WH) +
    path(`M${x + 45} 285 L${x + 45} 250 Q${x + 60} 222 ${x + 75} 250 L${x + 75} 285 Z`) +
    path(`M${x + 45} 400 L${x + 45} 365 Q${x + 60} 337 ${x + 75} 365 L${x + 75} 400 Z`);
  const doorD = 'M255 540 L255 455 Q300 400 345 455 L345 540 Z';
  return {
    defs: `<clipPath id="cas-door"><path d="${doorD}"/></clipPath>`,
    body:
      cloud(230, 40, 0.8) +
      tower(80) +
      tower(400) +
      path(keep, WH) +
      circle(300, 310, 30) +
      path('M300 280 L300 340 M270 310 L330 310') +
      path(doorD, WH) +
      `<g clip-path="url(#cas-door)">${path('M278 400 L278 540 M300 400 L300 540 M322 400 L322 540 M250 470 L350 470 M250 505 L350 505')}</g>` +
      path(doorD) +
      rect(220, 380, 30, 14) +
      rect(355, 260, 30, 14) +
      rect(225, 250, 30, 14) +
      rect(355, 400, 30, 14) +
      path('M20 540 L580 540'),
  };
}

function tren() {
  const wheel = (cx, cy, r) => circle(cx, cy, r, WH) + circle(cx, cy, r * 0.35);
  return (
    cloud(40, 40, 0.8) +
    circle(495, 210, 22, WH) +
    circle(522, 160, 30, WH) +
    circle(555, 100, 36, WH) +
    path('M20 520 L580 520') +
    poly([[480, 312], [468, 250], [522, 250], [510, 312]], WH) +
    rect(440, 310, 110, 130, WH, 10) +
    path('M470 310 L470 440 M500 310 L500 440') +
    rect(330, 240, 112, 200, WH) +
    rect(320, 225, 132, 22, WH, 6) +
    rect(355, 272, 60, 55, null, 6) +
    poly([[550, 440], [588, 482], [550, 482]], WH) +
    rect(320, 440, 232, 30, WH) +
    wheel(370, 478, 38) +
    wheel(480, 478, 38) +
    circle(60, 312, 20, WH) +
    circle(100, 306, 24, WH) +
    circle(140, 314, 18, WH) +
    rect(20, 330, 140, 110, WH, 6) +
    rect(170, 330, 140, 110, WH, 6) +
    rect(190, 350, 40, 40, null, 4) +
    rect(250, 350, 40, 40, null, 4) +
    path('M160 450 L170 450 M310 450 L320 450') +
    wheel(55, 470, 28) +
    wheel(125, 470, 28) +
    wheel(205, 470, 28) +
    wheel(275, 470, 28)
  );
}

// ---------------------------------------------------------------- DIFÍCIL (nuevos)

function mandalaEstrella() {
  const C = 300;
  const star8 = (R, r, off) => poly(Array.from({ length: 16 }, (_, i) => pol(i % 2 ? r : R, off + i * 22.5, C, C)), WH);
  return (
    circle(C, C, 285, WH) +
    around(16, (a) => poly([pol(205, a - 9, C, C), pol(280, a, C, C), pol(205, a + 9, C, C)], WH) + path(`M${pol(215, a, C, C).join(' ')} L${pol(255, a, C, C).join(' ')}`)) +
    circle(C, C, 205, WH) +
    circle(C, C, 178) +
    around(32, (a) => {
      const [x, y] = pol(192, a, C, C);
      return circle(x, y, 5, WH);
    }) +
    star8(175, 115, 0) +
    star8(140, 100, 11.25) +
    circle(C, C, 95, WH) +
    around(24, (a) => rot(a, '<path d="M0 -60 C11 -72 11 -84 0 -94 C-11 -84 -11 -72 0 -60 Z" fill="#fff"/>')) +
    circle(C, C, 62, WH) +
    circle(C, C, 30) +
    around(6, (a) => {
      const [x, y] = pol(30, a, C, C);
      return circle(x, y, 30);
    })
  );
}

function mandalaCorazones() {
  const C = 300;
  return (
    circle(C, C, 285, WH) +
    around(20, (a) => {
      const [x, y] = pol(250, a, C, C);
      return circle(x, y, 32, WH);
    }) +
    circle(C, C, 250, WH) +
    around(8, (a) => {
      const [x, y] = pol(170, a, C, C);
      return path(tp(HEART, x, y, 62, a), WH) + path(tp(HEART, x, y, 32, a));
    }) +
    around(8, (a) => {
      const [x, y] = pol(178, a, C, C);
      return circle(x, y, 15, WH) + circle(x, y, 5, BK);
    }, 22.5) +
    around(24, (a) => {
      const [x, y] = pol(232, a, C, C);
      return circle(x, y, 6);
    }, 7.5) +
    circle(C, C, 110, WH) +
    around(16, (a) => {
      const [x, y] = pol(85, a, C, C);
      return path(tp(DROP, x, y, 18, a), WH);
    }) +
    circle(C, C, 60, WH) +
    around(8, (a) => rot(a, '<path d="M0 -15 C15 -30 12 -48 0 -56 C-12 -48 -15 -30 0 -15 Z" fill="#fff"/>')) +
    circle(C, C, 15, WH)
  );
}

function tortugaZen() {
  const shellD = 'M70 410 C70 150 530 150 530 410 Z';
  const s = 26;
  const w = Math.sqrt(3) * s;
  let hexes = '';
  let row = 0;
  for (let y = 140; y <= 430; y += 1.5 * s, row++) {
    for (let x = row % 2 ? 60 + w / 2 : 60; x <= 560; x += w) {
      const v = Array.from({ length: 6 }, (_, i) => pol(s, i * 60, x, y));
      hexes += poly(v) + circle(n2(x), n2(y), 8);
    }
  }
  const leg = (x) => ellipse(x, 445, 42, 34, WH);
  let dots = '';
  for (let y = 400; y < 490; y += 18) for (let x = 100; x < 500; x += 18) dots += circle(x + (y % 36 ? 9 : 0), y, 4);
  return {
    defs:
      `<clipPath id="tz-shell"><path d="${shellD}"/></clipPath>` +
      '<clipPath id="tz-legs"><ellipse cx="160" cy="445" rx="42" ry="34"/><ellipse cx="440" cy="445" rx="42" ry="34"/></clipPath>',
    body:
      leg(160) +
      leg(440) +
      `<g clip-path="url(#tz-legs)">${dots}</g>` +
      leg(160).replace(' fill="#fff"', '') +
      leg(440).replace(' fill="#fff"', '') +
      poly([[75, 395], [25, 420], [80, 422]], WH) +
      path('M505 400 Q545 372 545 320 L585 330 Q590 390 525 412 Z', WH) +
      circle(560, 300, 34, WH) +
      circle(572, 292, 6, BK) +
      path('M560 318 Q574 324 585 314') +
      path(shellD, WH) +
      `<g clip-path="url(#tz-shell)">${hexes}</g>` +
      path(shellD) +
      path('M55 410 L545 410 Q545 440 515 440 L85 440 Q55 440 55 410 Z', WH) +
      path(Array.from({ length: 15 }, (_, i) => `M${n2(85 + i * 30.7)} 410 L${n2(85 + i * 30.7 + 15)} 440`).join(' ')) +
      path('M10 500 L590 500') +
      path('M40 560 Q60 530 80 560 M140 575 Q160 545 180 575 M420 570 Q440 540 460 570 M520 555 Q540 525 560 555'),
  };
}

function vidriera() {
  const archD = 'M110 560 L110 260 A190 190 0 0 1 490 260 L490 560 Z';
  const r = rng(7);
  const step = 54;
  const grid = [];
  for (let j = 0; j <= 10; j++) {
    grid[j] = [];
    for (let i = 0; i <= 8; i++) grid[j][i] = [n2(83 + i * step + (r() - 0.5) * 26), n2(50 + j * step + (r() - 0.5) * 26)];
  }
  let d = '';
  for (let j = 0; j <= 10; j++) {
    for (let i = 0; i <= 8; i++) {
      const [x, y] = grid[j][i];
      if (i < 8) d += `M${x} ${y} L${grid[j][i + 1].join(' ')} `;
      if (j < 10) d += `M${x} ${y} L${grid[j + 1][i].join(' ')} `;
      if (i < 8 && j < 10) {
        const [a, b] = (i + j) % 2 ? [grid[j][i], grid[j + 1][i + 1]] : [grid[j][i + 1], grid[j + 1][i]];
        d += `M${a.join(' ')} L${b.join(' ')} `;
      }
    }
  }
  const rose = around(12, (a) => {
    const [x, y] = pol(78, a, 300, 250);
    return circle(x, y, 42);
  });
  return {
    defs:
      `<clipPath id="vid-arch"><path d="${archD}"/></clipPath>` +
      '<clipPath id="vid-rose"><circle cx="300" cy="250" r="120"/></clipPath>',
    body:
      path('M90 575 L90 260 A210 210 0 0 1 510 260 L510 575 Z', WH) +
      path(archD, WH) +
      `<g clip-path="url(#vid-arch)">${path(d)}</g>` +
      path(archD) +
      circle(300, 250, 120, WH) +
      `<g clip-path="url(#vid-rose)">${rose}</g>` +
      circle(300, 250, 120) +
      circle(300, 250, 36, WH) +
      circle(300, 250, 16) +
      rect(70, 560, 460, 30, WH, 6),
  };
}

function ciudad() {
  const r = rng(42);
  let back = '';
  let x = -10;
  while (x < 600) {
    const w = 60 + Math.round(r() * 45);
    const top = 120 + Math.round(r() * 140);
    back += rect(x, top, w, 560 - top, WH);
    for (let yy = top + 18; yy < 520; yy += 34) for (let xx = x + 12; xx + 14 < x + w - 6; xx += 24) back += rect(xx, yy, 13, 18);
    x += w;
  }
  let front = '';
  x = -20;
  let k = 0;
  while (x < 600) {
    const w = 80 + Math.round(r() * 50);
    const top = 290 + Math.round(r() * 100);
    if (k % 3 === 1) front += poly([[x - 6, top], [x + w / 2, top - 60], [x + w + 6, top]], WH);
    front += rect(x, top, w, 540 - top, WH);
    for (let yy = top + 22; yy < 500; yy += 46) for (let xx = x + 14; xx + 22 < x + w - 8; xx += 34) front += rect(xx, yy, 22, 28, null, 3) + path(`M${xx + 11} ${yy} L${xx + 11} ${yy + 28}`);
    front += rect(x + w / 2 - 14, 500, 28, 40);
    x += w + 8;
    k++;
  }
  let street = rect(-5, 540, 610, 65, WH);
  for (let sx = 10; sx < 600; sx += 70) street += rect(sx, 566, 40, 9, null, 3);
  return (
    circle(500, 70, 40, WH) +
    circle(488, 60, 8) +
    circle(512, 82, 6) +
    star(80, 50, 14) +
    star(200, 80, 10) +
    star(320, 40, 12) +
    star(420, 100, 9) +
    back +
    front +
    street
  );
}

function jardin() {
  const r = rng(3);
  const items = [];
  for (let j = 0; j <= 6; j++) {
    for (let i = 0; i <= 6; i++) {
      items.push({ x: n2(i * 100 + (r() - 0.5) * 50), y: n2(j * 100 + (r() - 0.5) * 50), s: 34 + r() * 26, n: 5 + Math.floor(r() * 4), a: r() * 60 });
    }
  }
  items.sort((a, b) => a.y - b.y);
  let out = '';
  for (const f of items) {
    const { x, y, s, n, a } = f;
    out += ellipse(n2(x + s * 0.9), n2(y + s * 0.55), n2(s * 0.5), n2(s * 0.22), WH, ` transform="rotate(${n2(a - 30)} ${n2(x + s * 0.9)} ${n2(y + s * 0.55)})"`);
    out += around(n, (ang) => {
      const [px, py] = pol(s * 0.55, ang, x, y);
      return ellipse(px, py, n2(s * 0.3), n2(s * 0.5), WH, ` transform="rotate(${n2(ang)} ${px} ${py})"`);
    }, a);
    out += circle(x, y, n2(s * 0.3), WH) + circle(x, y, n2(s * 0.12));
  }
  return {
    defs: '<clipPath id="jar-frame"><rect x="20" y="20" width="560" height="560" rx="36"/></clipPath>',
    body: `<g clip-path="url(#jar-frame)">${out}</g>${rect(20, 20, 560, 560, null, 36)}`,
  };
}

// ---------------------------------------------------------------- más utilidades

// Escala un trazado alrededor de un punto (sin cambiar el grosor de la línea).
const scaleAbout = (d, px, py, s) => tp(tp(d, -px, -py, 1), px, py, s);

function pine(x, y, h) {
  const w = h * 0.42;
  return (
    rect(x - h * 0.06, y - h * 0.16, h * 0.12, h * 0.16, WH) +
    poly([[x - w, y - h * 0.14], [x, y - h * 0.62], [x + w, y - h * 0.14]], WH) +
    poly([[x - w * 0.8, y - h * 0.42], [x, y - h * 0.85], [x + w * 0.8, y - h * 0.42]], WH) +
    poly([[x - w * 0.6, y - h * 0.66], [x, y - h], [x + w * 0.6, y - h * 0.66]], WH)
  );
}

// ---------------------------------------------------------------- FÁCIL (tanda 3)

function luna() {
  return (
    star(450, 95, 40) +
    star(530, 235, 24) +
    star(480, 500, 32) +
    star(110, 530, 24) +
    star(330, 545, 20) +
    circle(530, 380, 8) +
    circle(400, 560, 6) +
    circle(60, 90, 7) +
    path('M273.4 100.1 A200 200 0 1 0 462 382.9 A170 170 0 0 1 273.4 100.1 Z', WH) +
    path('M135 275 Q150 290 165 275') +
    circle(128, 318, 14) +
    path('M150 345 Q172 362 194 345')
  );
}

function seta() {
  return (
    path('M30 520 L570 520') +
    path('M120 520 L112 495 M135 520 L138 492 M470 520 L465 492 M485 520 L492 496') +
    path('M240 330 Q228 470 218 520 L382 520 Q372 470 360 330 Z', WH) +
    circle(275, 420, 9, BK) +
    circle(325, 420, 9, BK) +
    path('M280 455 Q300 472 320 455') +
    path('M90 340 C90 140 510 140 510 340 Q300 385 90 340 Z', WH) +
    circle(300, 240, 30) +
    circle(200, 258, 24) +
    circle(405, 262, 24) +
    circle(150, 315, 14) +
    circle(455, 315, 14)
  );
}

function caracol() {
  let spiral = '';
  const cx = 330, cy = 280;
  for (let i = 0; i <= 160; i++) {
    const t = (i / 160) * 5.6 * Math.PI;
    const r = 112 * (1 - t / (6.2 * Math.PI));
    spiral += `${i ? 'L' : 'M'}${n2(cx + r * Math.cos(t))} ${n2(cy + r * Math.sin(t))} `;
  }
  return (
    path('M30 445 L570 445') +
    path('M480 445 L150 445 Q95 445 95 395 L95 320 Q95 280 135 280 Q175 280 175 320 L175 400 L470 400 Q500 400 500 422 Q500 445 480 445 Z', WH) +
    path('M115 285 L100 222 M155 285 L170 222') +
    circle(100, 212, 13, WH) +
    circle(170, 212, 13, WH) +
    circle(100, 214, 5, BK) +
    circle(170, 214, 5, BK) +
    path('M115 340 Q135 356 155 340') +
    circle(cx, cy, 125, WH) +
    path(spiral) +
    sun(500, 90, 34)
  );
}

function cupcake() {
  const top = [190, 410];
  const bot = [220, 380];
  let lines = '';
  for (let i = 1; i <= 4; i++) {
    lines += `M${top[0] + i * 44} 350 L${bot[0] + i * 32} 540 `;
  }
  return (
    poly([[190, 350], [410, 350], [380, 540], [220, 540]], WH) +
    path(lines) +
    path('M170 360 Q140 330 175 300 Q160 240 225 240 Q240 180 300 185 Q360 180 375 240 Q440 240 425 300 Q460 330 430 360 Q300 385 170 360 Z', WH) +
    path('M300 140 Q305 108 332 96') +
    circle(300, 162, 26, WH) +
    path('M220 290 L232 300 M270 250 L282 244 M330 225 L340 236 M380 280 L392 272 M300 300 L304 314 M250 330 L262 336 M350 330 L362 324') +
    star(100, 120, 26) +
    star(500, 160, 20) +
    star(490, 480, 24)
  );
}

function mariquita() {
  return (
    path('M120 520 Q300 470 480 520 Q300 600 120 520 Z', WH) +
    path('M130 300 L70 280 M125 360 L60 370 M150 430 L95 470 M470 300 L530 280 M475 360 L540 370 M450 430 L505 470') +
    path('M270 90 Q250 45 222 38 M330 90 Q350 45 378 38') +
    circle(220, 36, 12, WH) +
    circle(380, 36, 12, WH) +
    circle(300, 150, 80, WH) +
    circle(270, 112, 13, WH) +
    circle(330, 112, 13, WH) +
    circle(272, 114, 5, BK) +
    circle(332, 114, 5, BK) +
    path('M282 128 Q300 137 318 128') +
    circle(300, 330, 190, WH) +
    path('M300 140 L300 520') +
    circle(210, 255, 30) +
    circle(390, 255, 30) +
    circle(190, 375, 26) +
    circle(410, 375, 26) +
    circle(258, 455, 22) +
    circle(342, 455, 22)
  );
}

function arbol() {
  return (
    path('M40 560 L560 560') +
    path('M262 560 L272 380 L328 380 L338 560 Z', WH) +
    ellipse(300, 470, 16, 24) +
    path('M150 330 Q90 300 120 240 Q90 160 170 140 Q200 70 290 80 Q360 50 410 110 Q490 110 480 190 Q530 250 470 300 Q470 360 400 350 Q350 390 290 360 Q230 390 180 355 Q150 360 150 330 Z', WH) +
    circle(200, 205, 22, WH) +
    circle(330, 150, 22, WH) +
    circle(420, 225, 22, WH) +
    circle(260, 290, 22, WH) +
    circle(380, 300, 22, WH) +
    path('M470 470 Q485 455 500 470 Q515 455 530 470') +
    cloud(410, 20, 0.6)
  );
}

function pelota() {
  return (
    sun(90, 90, 36) +
    path('M20 545 Q300 520 580 545') +
    ellipse(300, 535, 150, 16, WH) +
    star(500, 520, 42, 18) +
    circle(300, 300, 220, WH) +
    ellipse(300, 300, 90, 220) +
    ellipse(300, 300, 165, 220) +
    path('M195 140 Q150 175 130 225')
  );
}

function regalo() {
  const bow = path('M300 200 C230 120 165 145 200 195 Q240 215 300 200 Z', WH);
  return (
    rect(130, 260, 340, 280, WH) +
    path('M275 270 L275 540 M325 270 L325 540 M130 380 L275 380 M325 380 L470 380 M130 420 L275 420 M325 420 L470 420') +
    circle(185, 320, 12) +
    circle(420, 480, 12) +
    circle(200, 480, 10) +
    circle(410, 320, 10) +
    rect(110, 200, 380, 70, WH, 8) +
    path('M275 200 L275 270 M325 200 L325 270') +
    bow +
    mirror(bow) +
    circle(300, 198, 20, WH) +
    star(80, 110, 22) +
    star(520, 100, 26) +
    star(540, 420, 18)
  );
}

// ---------------------------------------------------------------- MEDIO (tanda 3)

function perro() {
  const ear = path('M215 140 Q140 150 145 260 Q150 330 205 305 Q212 240 232 185 Z', WH);
  return (
    path('M30 565 L570 565') +
    path('M405 470 Q495 420 488 350 Q502 336 512 352 Q530 440 418 505 Z', WH) +
    ellipse(300, 440, 125, 120, WH) +
    ellipse(300, 455, 60, 75) +
    ellipse(245, 545, 45, 24, WH) +
    ellipse(355, 545, 45, 24, WH) +
    path('M230 535 L230 555 M245 532 L245 557 M260 535 L260 555 M340 535 L340 555 M355 532 L355 557 M370 535 L370 555') +
    path('M215 312 Q300 348 385 312 L380 340 Q300 376 220 340 Z', WH) +
    circle(300, 362, 15, WH) +
    circle(300, 205, 105, WH) +
    ellipse(338, 195, 30, 28) +
    ear +
    mirror(ear) +
    circle(265, 198, 12, BK) +
    circle(338, 198, 12, BK) +
    ellipse(300, 258, 55, 40, WH) +
    ellipse(300, 238, 18, 12, BK) +
    path('M300 250 L300 268 Q285 286 268 272 M300 268 Q315 286 332 272') +
    path('M290 278 Q300 300 310 278')
  );
}

function conejo() {
  const ear = ellipse(250, 125, 36, 100, WH, ' transform="rotate(-10 250 125)"') + ellipse(250, 132, 18, 72, null, ' transform="rotate(-10 250 132)"');
  return (
    path('M30 565 L570 565') +
    circle(412, 470, 28, WH) +
    ellipse(300, 445, 115, 110, WH) +
    ellipse(300, 465, 60, 65) +
    poly([[282, 382], [318, 382], [300, 478]], WH) +
    path('M290 382 Q280 360 268 352 M300 382 L300 350 M310 382 Q320 360 332 352') +
    ellipse(262, 400, 24, 34, WH) +
    ellipse(338, 400, 24, 34, WH) +
    ellipse(232, 540, 56, 25, WH) +
    ellipse(368, 540, 56, 25, WH) +
    ear +
    mirror(ear) +
    circle(300, 250, 95, WH) +
    circle(265, 235, 11, BK) +
    circle(335, 235, 11, BK) +
    poly([[288, 262], [312, 262], [300, 276]], WH) +
    path('M300 276 Q300 292 285 296 M300 276 Q300 292 315 296') +
    path('M250 270 L195 260 M250 282 L195 290 M350 270 L405 260 M350 282 L405 290') +
    circle(240, 285, 14) +
    circle(360, 285, 14)
  );
}

function ballena() {
  const bodyD = 'M90 330 C90 210 250 180 380 230 C450 255 480 300 470 340 C450 410 330 430 250 430 C150 430 90 400 90 330 Z';
  return {
    defs: `<clipPath id="bal-body"><path d="${bodyD}"/></clipPath>`,
    body:
      path('M250 195 Q240 130 200 108 M262 195 Q262 115 262 80 M274 195 Q286 130 325 108') +
      path(tp(DROP, 190, 95, 12, -40), WH) +
      path(tp(DROP, 262, 62, 12), WH) +
      path(tp(DROP, 335, 95, 12, 40), WH) +
      path('M440 320 Q500 300 520 250 Q540 205 580 192 Q560 240 590 282 Q540 276 520 300 Q500 340 452 352 Z', WH) +
      path(bodyD, WH) +
      `<g clip-path="url(#bal-body)">${path('M80 360 Q250 440 480 320 M140 392 L150 440 M190 404 L196 450 M240 410 L242 450 M290 408 L290 450 M340 398 L336 445 M390 380 L382 430')}</g>` +
      path(bodyD) +
      path('M270 380 Q290 448 345 440 Q325 410 326 380 Z', WH) +
      circle(165, 300, 11, BK) +
      path('M108 352 Q140 372 180 360') +
      circle(200, 335, 14) +
      path('M0 470 Q50 450 100 470 Q150 490 200 470 Q250 450 300 470 Q350 490 400 470 Q450 450 500 470 Q550 490 600 470 L600 600 L0 600 Z', WH) +
      path('M0 535 Q50 515 100 535 Q150 555 200 535 Q250 515 300 535 Q350 555 400 535 Q450 515 500 535 Q550 555 600 535'),
  };
}

function abeja() {
  const bodyD = 'M150 320 C150 250 230 215 300 215 C370 215 450 250 450 320 C450 390 370 425 300 425 C230 425 150 390 150 320 Z';
  const flower = (x, y) =>
    around(6, (a) => {
      const [px, py] = pol(26, a, x, y);
      return circle(px, py, 18, WH);
    }) + circle(x, y, 16, WH);
  return {
    defs: `<clipPath id="abe-body"><path d="${bodyD}"/></clipPath>`,
    body:
      path('M60 140 L80 150 M100 160 L120 172 M140 182 L158 194') +
      path('M470 580 L470 520') +
      flower(470, 505) +
      path('M90 580 L90 535') +
      flower(90, 520) +
      ellipse(270, 200, 58, 88, WH, ' transform="rotate(-20 270 200)"') +
      ellipse(345, 195, 52, 82, WH, ' transform="rotate(15 345 195)"') +
      path('M265 280 L270 140 M340 270 L350 140') +
      poly([[440, 305], [495, 320], [440, 338]], WH) +
      path(bodyD, WH) +
      `<g clip-path="url(#abe-body)">${path('M250 200 Q232 320 250 440 M290 200 Q272 320 290 440 M340 200 Q322 320 340 440 M380 200 Q362 320 380 440')}</g>` +
      path(bodyD) +
      path('M140 240 Q120 180 90 168 M170 234 Q182 175 162 148') +
      circle(88, 166, 11, WH) +
      circle(160, 144, 11, WH) +
      circle(160, 300, 70, WH) +
      circle(135, 290, 10, BK) +
      circle(185, 290, 10, BK) +
      path('M135 325 Q160 345 185 325') +
      circle(115, 315, 11) +
      circle(205, 315, 11),
  };
}

function avion() {
  const bodyD = 'M80 300 Q80 260 140 255 L470 250 Q540 255 562 290 Q540 322 470 326 L140 332 Q80 332 80 300 Z';
  let windows = '';
  for (let x = 200; x <= 440; x += 40) windows += circle(x, 285, 11);
  return {
    defs: `<clipPath id="avi-body"><path d="${bodyD}"/></clipPath>`,
    body:
      sun(500, 90, 36) +
      cloud(40, 420, 0.9) +
      cloud(380, 450, 0.8) +
      cloud(170, 40, 0.7) +
      poly([[280, 256], [330, 256], [270, 168], [232, 168]], WH) +
      poly([[100, 262], [72, 160], [128, 160], [180, 258]], WH) +
      path(bodyD, WH) +
      `<g clip-path="url(#avi-body)">${path('M60 312 L580 306')}</g>` +
      path(bodyD) +
      windows +
      path('M480 262 Q520 266 540 285 L490 285 Z') +
      rect(150, 270, 26, 40, null, 6) +
      poly([[260, 300], [340, 300], [262, 440], [200, 440]], WH) +
      ellipse(290, 380, 34, 16, WH, ' transform="rotate(-60 290 380)"')
  };
}

function robot() {
  return (
    path('M30 565 L570 565') +
    rect(215, 480, 60, 60, WH) +
    rect(325, 480, 60, 60, WH) +
    rect(195, 535, 100, 30, WH, 12) +
    rect(305, 535, 100, 30, WH, 12) +
    rect(110, 300, 60, 130, WH, 25) +
    rect(430, 300, 60, 130, WH, 25) +
    path('M120 450 L120 470 Q140 490 160 470 L160 450 M440 450 L440 470 Q460 490 480 470 L480 450') +
    rect(170, 285, 260, 200, WH, 20) +
    rect(220, 320, 160, 90, null, 10) +
    circle(255, 365, 14) +
    circle(300, 365, 14) +
    circle(345, 365, 14) +
    rect(240, 430, 120, 30, null, 8) +
    path('M270 430 L270 460 M300 430 L300 460 M330 430 L330 460') +
    rect(275, 258, 50, 30, WH) +
    path('M300 110 L300 62') +
    circle(300, 50, 14, WH) +
    rect(180, 160, 24, 52, WH, 6) +
    rect(396, 160, 24, 52, WH, 6) +
    rect(200, 110, 200, 150, WH, 20) +
    circle(255, 178, 25, WH) +
    circle(345, 178, 25, WH) +
    circle(255, 178, 10, BK) +
    circle(345, 178, 10, BK) +
    rect(250, 218, 100, 24, null, 6) +
    path('M275 218 L275 242 M300 218 L300 242 M325 218 L325 242')
  );
}

function dinosaurio() {
  const bodyD =
    'M120 420 C120 300 220 270 300 280 C340 200 370 120 440 110 C510 100 545 150 522 190 C505 220 470 215 452 232 C430 262 420 300 430 350 C440 400 420 450 380 470 L380 530 L330 530 L330 480 L250 480 L250 530 L200 530 L200 470 C180 460 150 450 120 420 Z';
  const spikes = [
    [165, 318, -35], [215, 292, -15], [268, 282, -5], [318, 248, -40], [345, 188, -35], [380, 140, -30],
  ]
    .map(([x, y, a]) => poly([pol(40, a, x, y), pol(20, a - 90, ...pol(12, a + 180, x, y)), pol(20, a + 90, ...pol(12, a + 180, x, y))], WH))
    .join('');
  return {
    defs: `<clipPath id="dino-body"><path d="${bodyD}"/></clipPath>`,
    body:
      path('M20 530 L580 530') +
      path('M40 530 Q60 470 90 520 M520 530 Q540 480 565 525') +
      path('M135 405 Q60 430 25 372 Q85 398 150 366 Z', WH) +
      spikes +
      path(bodyD, WH) +
      `<g clip-path="url(#dino-body)">${path('M360 300 Q300 420 400 470 M380 340 L430 330 M370 380 L430 380 M380 420 L432 428')}</g>` +
      path(bodyD) +
      circle(240, 370, 20) +
      circle(300, 335, 14) +
      circle(200, 420, 12) +
      ellipse(420, 330, 22, 11, WH, ' transform="rotate(30 420 330)"') +
      circle(470, 150, 12, BK) +
      circle(510, 140, 4, BK) +
      path('M470 190 Q495 200 515 184'),
  };
}

function oso() {
  const ear = circle(210, 118, 45, WH) + circle(210, 118, 24);
  const bow = poly([[300, 322], [252, 300], [252, 344]], WH);
  return (
    path('M30 575 L570 575') +
    ellipse(300, 420, 120, 125, WH) +
    ellipse(300, 435, 70, 78) +
    path(tp(HEART, 300, 430, 26), WH) +
    ellipse(188, 385, 40, 70, WH, ' transform="rotate(25 188 385)"') +
    ellipse(412, 385, 40, 70, WH, ' transform="rotate(-25 412 385)"') +
    circle(220, 520, 55, WH) +
    circle(380, 520, 55, WH) +
    circle(220, 525, 28) +
    circle(380, 525, 28) +
    ear +
    mirror(ear) +
    circle(300, 200, 110, WH) +
    ellipse(300, 245, 52, 40, WH) +
    ellipse(300, 228, 18, 12, BK) +
    path('M300 240 L300 258 Q285 272 270 262 M300 258 Q315 272 330 262') +
    circle(258, 180, 11, BK) +
    circle(342, 180, 11, BK) +
    bow +
    mirror(bow) +
    circle(300, 322, 13, WH)
  );
}

// ---------------------------------------------------------------- DIFÍCIL (tanda 3)

function mandalaSol() {
  const C = 300;
  return (
    circle(C, C, 285, WH) +
    around(24, (a, i) => {
      const L = i % 2 ? 236 : 280;
      return poly([pol(150, a - 6, C, C), pol(L, a, C, C), pol(150, a + 6, C, C)], WH) + path(`M${pol(170, a, C, C).join(' ')} L${pol(L - 34, a, C, C).join(' ')}`);
    }) +
    around(24, (a) => {
      const [x, y] = pol(250, a, C, C);
      return circle(x, y, 8, WH);
    }, 7.5) +
    circle(C, C, 160, WH) +
    around(36, (a) => {
      const [x, y] = pol(142, a, C, C);
      return circle(x, y, 10, WH);
    }) +
    circle(C, C, 126, WH) +
    around(12, (a) => rot(a, '<path d="M0 -50 C30 -70 30 -105 0 -122 C-30 -105 -30 -70 0 -50 Z" fill="#fff"/><path d="M0 -66 C16 -78 16 -98 0 -108 C-16 -98 -16 -78 0 -66 Z"/>')) +
    circle(C, C, 50, WH) +
    around(8, (a) => {
      const [x, y] = pol(32, a, C, C);
      return circle(x, y, 8);
    }) +
    circle(C, C, 14, WH)
  );
}

function mandalaHojas() {
  const C = 300;
  const leaf = '<path d="M0 -170 C42 -200 42 -250 0 -282 C-42 -250 -42 -200 0 -170 Z" fill="#fff"/><path d="M0 -176 L0 -272 M0 -200 L18 -216 M0 -200 L-18 -216 M0 -232 L15 -246 M0 -232 L-15 -246"/>';
  const small = '<path d="M0 -50 C30 -70 30 -106 0 -126 C-30 -106 -30 -70 0 -50 Z" fill="#fff"/><path d="M0 -58 L0 -116"/>';
  return (
    circle(C, C, 285, WH) +
    around(16, (a) => rot(a, leaf)) +
    around(16, (a) => {
      const [x, y] = pol(262, a, C, C);
      return circle(x, y, 7, WH);
    }, 11.25) +
    circle(C, C, 170, WH) +
    poly(Array.from({ length: 60 }, (_, i) => pol(i % 2 ? 150 : 168, i * 6, C, C)), WH) +
    circle(C, C, 130, WH) +
    around(8, (a) => rot(a, small)) +
    around(8, (a) => {
      const [x, y] = pol(100, a, C, C);
      return circle(x, y, 10, WH);
    }, 22.5) +
    circle(C, C, 45, WH) +
    circle(C, C, 25) +
    around(6, (a) => {
      const [x, y] = pol(35, a, C, C);
      return circle(x, y, 4, BK);
    })
  );
}

function mariposaZen() {
  const up = 'M300 250 C240 80 60 40 50 170 C40 280 190 300 300 290 Z';
  const low = 'M300 290 C190 300 80 380 130 480 C180 560 290 450 300 320 Z';
  const up2 = scaleAbout(up, 300, 280, 0.72);
  const up3 = scaleAbout(up, 300, 280, 0.4);
  const low2 = scaleAbout(low, 300, 300, 0.7);
  const low3 = scaleAbout(low, 300, 300, 0.38);
  let dots = '';
  for (let y = 40; y < 560; y += 26) for (let x = 40 + ((y / 26) % 2) * 13; x < 300; x += 26) dots += circle(x, y, 7);
  let rays = '';
  for (let a = -100; a <= -5; a += 10) {
    const [x, y] = pol(320, a, 300, 280);
    rays += `M300 280 L${x} ${y} `;
  }
  let rays2 = '';
  for (let a = 180; a <= 280; a += 14) {
    const [x, y] = pol(320, a, 300, 300);
    rays2 += `M300 300 L${x} ${y} `;
  }
  const half =
    path(up, WH) +
    `<g clip-path="url(#mz-up)">${dots}</g>` +
    path(up2, WH) +
    `<g clip-path="url(#mz-up2)">${path(rays)}</g>` +
    path(up2) +
    path(up3, WH) +
    circle(165, 175, 12) +
    path(up) +
    path(low, WH) +
    `<g clip-path="url(#mz-low)">${dots}</g>` +
    path(low2, WH) +
    `<g clip-path="url(#mz-low2)">${path(rays2)}</g>` +
    path(low2) +
    path(low3, WH) +
    path(low) +
    path('M292 140 Q262 70 222 52') +
    circle(220, 48, 11, WH);
  const bodyClip = '<ellipse cx="300" cy="310" rx="20" ry="130"/>';
  return {
    defs:
      `<clipPath id="mz-up"><path d="${up}"/></clipPath><clipPath id="mz-up2"><path d="${up2}"/></clipPath>` +
      `<clipPath id="mz-low"><path d="${low}"/></clipPath><clipPath id="mz-low2"><path d="${low2}"/></clipPath>` +
      `<clipPath id="mz-body">${bodyClip}</clipPath>`,
    body:
      half +
      mirror(half) +
      ellipse(300, 310, 20, 130, WH) +
      `<g clip-path="url(#mz-body)">${path('M270 230 L330 230 M270 260 L330 260 M270 290 L330 290 M270 320 L330 320 M270 350 L330 350 M270 380 L330 380 M270 410 L330 410')}</g>` +
      ellipse(300, 310, 20, 130) +
      circle(300, 155, 32, WH) +
      circle(288, 150, 5, BK) +
      circle(312, 150, 5, BK) +
      path('M288 166 Q300 174 312 166'),
  };
}

function zorroGeo() {
  const A = [150, 60], B = [125, 235], C = [250, 170], X = [180, 150];
  const G = [300, 190], J = [200, 300], H = [80, 335], L = [300, 330];
  const M = [175, 425], P = [250, 455], O = [300, 520], Pc = [300, 445];
  const S1 = [130, 585], S2 = [250, 565], S3 = [300, 590];
  const tris = [
    [A, B, X], [A, X, C], [X, B, C],
    [B, C, J], [C, G, J], [B, J, H], [J, G, L],
    [H, J, M], [J, L, P], [J, P, M], [L, P, Pc], [P, Pc, O], [M, P, O],
    [M, S1, S2], [M, S2, O], [S2, S3, O],
  ];
  const half = tris.map((t) => poly(t)).join('');
  const eye = path('M182 272 Q215 250 248 272 Q215 288 182 272 Z', WH) + circle(215, 271, 7, BK);
  return half + mirror(half) + eye + mirror(eye) + ellipse(300, 505, 26, 17, BK);
}

function montanas() {
  const trees = [
    [40, 505, 95], [95, 478, 80], [150, 462, 70], [470, 470, 72], [522, 486, 92], [572, 458, 80],
    [30, 590, 110], [88, 575, 90], [515, 592, 104], [568, 575, 88], [200, 458, 60], [420, 460, 62],
  ].sort((a, b) => a[1] - b[1]);
  return (
    sun(470, 105, 42) +
    cloud(40, 60, 0.9) +
    cloud(240, 30, 0.7) +
    path('M330 70 Q345 55 360 70 Q375 55 390 70 M380 120 Q392 108 404 120 Q416 108 428 120') +
    poly([[0, 330], [110, 170], [200, 280], [300, 130], [420, 290], [500, 190], [600, 300], [600, 600], [0, 600]], WH) +
    poly([[110, 170], [79, 215], [95, 205], [112, 220], [130, 205], [146.8, 215]]) +
    poly([[300, 130], [260, 190], [280, 178], [298, 195], [318, 180], [345, 190]]) +
    poly([[500, 190], [468, 230], [485, 220], [500, 236], [518, 222], [536.4, 230]]) +
    path('M0 420 Q150 340 300 400 Q450 450 600 380 L600 600 L0 600 Z', WH) +
    path('M120 525 Q300 470 480 525 Q300 580 120 525 Z', WH) +
    path('M200 515 L250 515 M300 505 L360 505 M260 540 L330 540 M370 530 L410 530') +
    trees.map(([x, y, h]) => pine(x, y, h)).join('')
  );
}

function pavoReal() {
  const base = [300, 430];
  let fan = '';
  const n = 15;
  for (let i = 0; i < n; i++) {
    const a = -84 + (i * 168) / (n - 1);
    const r = i % 2 ? 215 : 262;
    const [sx, sy] = pol(70, a, ...base);
    const [ex, ey] = pol(r - 36, a, ...base);
    fan += path(`M${sx} ${sy} L${ex} ${ey}`);
  }
  for (let i = 0; i < n; i++) {
    const a = -84 + (i * 168) / (n - 1);
    const r = i % 2 ? 215 : 262;
    const [x, y] = pol(r, a, ...base);
    fan += path(tp(DROP, x, y, 40, a + 180), WH) + path(tp(DROP, x, y + 0, 26, a + 180), WH) + circle(x, y, 10, WH);
  }
  return {
    defs: '<clipPath id="pav-body"><ellipse cx="300" cy="455" rx="72" ry="62"/></clipPath>',
    body:
      path('M30 565 L570 565') +
      path('M30 430 A270 270 0 0 1 570 430 Z', WH) +
      fan +
      path('M280 515 L270 565 M320 515 L330 565 M262 565 L278 565 M322 565 L338 565') +
      ellipse(300, 455, 72, 62, WH) +
      `<g clip-path="url(#pav-body)">${Array.from({ length: 4 }, (_, r) =>
        Array.from({ length: 7 }, (_, c) => circle(240 + c * 20 + (r % 2) * 10, 520 - r * 22, 14, WH)).join('')
      ).join('')}</g>` +
      ellipse(300, 455, 72, 62) +
      path('M282 430 C266 370 270 290 290 240 C294 220 312 220 314 240 C322 300 334 370 318 430 Z', WH) +
      path('M296 185 L286 150 M302 183 L302 146 M308 185 L318 150') +
      circle(286, 146, 6, WH) +
      circle(302, 142, 6, WH) +
      circle(318, 146, 6, WH) +
      poly([[322, 205], [345, 212], [322, 220]], WH) +
      circle(302, 210, 24, WH) +
      circle(310, 206, 5, BK),
  };
}

function corazonZen() {
  const heart = tp(HEART, 300, 315, 285);
  const bounds = [-10, 175, 265, 350, 435, 610];
  const band = (y1, y2) => `M-10 ${y1} C150 ${y1 - 30} 450 ${y1 + 30} 610 ${y1} L610 ${y2} C450 ${y2 + 30} 150 ${y2 - 30} -10 ${y2} Z`;
  let defs = `<clipPath id="cz-heart"><path d="${heart}"/></clipPath>`;
  bounds.slice(0, -1).forEach((y, i) => (defs += `<clipPath id="cz-b${i}"><path d="${band(y, bounds[i + 1])}"/></clipPath>`));
  let dots = '';
  for (let y = 40; y < 200; y += 24) for (let x = 10 + ((y / 24) % 2) * 12; x < 600; x += 24) dots += circle(x, y, 6);
  let stripes = '';
  for (let k = -300; k < 700; k += 26) stripes += `M${k} 140 L${k + 160} 300 `;
  let scales = '';
  for (let y = 380; y >= 230; y -= 20) for (let x = (y / 20) % 2 ? 0 : 15; x < 620; x += 30) scales += circle(x, y, 15, WH);
  let hearts = '';
  for (let y = 360; y < 460; y += 46) for (let x = 20 + ((y / 46) % 2) * 30; x < 600; x += 60) hearts += path(tp(HEART, x, y, 17));
  let zig = '';
  const zz = [];
  for (let x = 0; x <= 600; x += 30) zz.push([x, (x / 30) % 2 ? 470 : 510]);
  zig += path('M' + zz.map((p) => p.join(' ')).join(' L'));
  zig += path('M' + zz.map(([x, y]) => `${x} ${y + 50}`).join(' L'));
  const curves = bounds.slice(1, -1).map((y) => `M-10 ${y} C150 ${y - 30} 450 ${y + 30} 610 ${y}`).join(' ');
  return {
    defs,
    body:
      path(heart, WH) +
      `<g clip-path="url(#cz-heart)">` +
      `<g clip-path="url(#cz-b0)">${dots}</g>` +
      `<g clip-path="url(#cz-b1)">${path(stripes)}</g>` +
      `<g clip-path="url(#cz-b2)">${scales}</g>` +
      `<g clip-path="url(#cz-b3)">${hearts}</g>` +
      `<g clip-path="url(#cz-b4)">${zig}</g>` +
      path(curves) +
      `</g>` +
      path(heart),
  };
}

function mosaicoTriangulos() {
  const s = 64;
  const h = (s * Math.sqrt(3)) / 2;
  let out = '';
  for (let j = 0; j * h < 600; j++) {
    const o = (j % 2) * (s / 2) - s;
    const y0 = j * h;
    const y1 = (j + 1) * h;
    for (let i = 0; o + i * s < 640; i++) {
      const x = o + i * s;
      const up = [[x, y1], [x + s / 2, y0], [x + s, y1]];
      const down = [[x + s / 2, y0], [x + s, y1], [x + s * 1.5, y0]];
      out += poly(up.map(([a, b]) => [n2(a), n2(b)]));
      out += poly(down.map(([a, b]) => [n2(a), n2(b)]));
      const cu = [x + s / 2, y0 + (2 * h) / 3];
      const cd = [x + s, y0 + h / 3];
      out += circle(n2(cu[0]), n2(cu[1]), 9);
      out += poly(down.map(([a, b]) => [n2(cd[0] + (a - cd[0]) * 0.45), n2(cd[1] + (b - cd[1]) * 0.45)]));
    }
  }
  return {
    defs: '<clipPath id="mt-frame"><rect x="30" y="30" width="540" height="540" rx="40"/></clipPath>',
    body: `<g clip-path="url(#mt-frame)">${out}</g>${rect(30, 30, 540, 540, null, 40)}`,
  };
}

// ---------------------------------------------------------------- FÁCIL (tanda 4)

function nube() {
  const drops = [[180, 375], [300, 405], [420, 375], [240, 495], [360, 495]]
    .map(([x, y]) => path(tp(DROP, x, y, 32), WH)).join('');
  return (
    drops +
    `<g transform="translate(92 120) scale(2.6)">${path('M10 60 Q0 20 40 20 Q55 -15 95 5 Q125 -10 135 25 Q165 30 155 60 Z', WH)}</g>`.replace('<path', '<path stroke-width="2.7"') +
    circle(255, 215, 12, BK) +
    circle(345, 215, 12, BK) +
    circle(220, 245, 16) +
    circle(380, 245, 16) +
    path('M265 240 Q300 270 335 240')
  );
}

function pato() {
  let waves = 'M0 472';
  for (let x = 0; x < 600; x += 100) waves += ` Q${x + 50} 450 ${x + 100} 472`;
  let waves2 = 'M0 540';
  for (let x = 0; x < 600; x += 100) waves2 += ` Q${x + 50} 518 ${x + 100} 540`;
  return (
    poly([[150, 340], [105, 270], [200, 325]], WH) +
    ellipse(290, 390, 165, 100, WH) +
    path('M215 385 Q285 330 355 390 Q285 440 215 385 Z', WH) +
    circle(390, 250, 80, WH) +
    path('M455 255 Q515 248 522 270 Q505 292 455 285 Z', WH) +
    path('M460 270 L518 270') +
    circle(408, 228, 13, BK) +
    circle(372, 280, 14) +
    path(waves + ' L600 600 L0 600 Z', WH) +
    path(waves2) +
    circle(90, 400, 12) +
    circle(60, 360, 8) +
    circle(530, 410, 10)
  );
}

function cometa() {
  const bow = (x, y) =>
    poly([[x, y], [x - 26, y - 16], [x - 26, y + 16]], WH) + poly([[x, y], [x + 26, y - 16], [x + 26, y + 16]], WH) + circle(x, y, 7, WH);
  return (
    cloud(40, 380, 0.75) +
    cloud(440, 60, 0.7) +
    path('M300 400 C260 460 340 500 290 560') +
    bow(291, 454) +
    bow(306, 504) +
    poly([[300, 60], [440, 230], [300, 400], [160, 230]], WH) +
    path('M300 60 L300 400 M160 230 L440 230') +
    circle(250, 170, 10, BK) +
    circle(350, 170, 10, BK) +
    path('M255 290 Q275 310 295 300') +
    path('M305 300 Q325 310 345 290')
  );
}

function tarta() {
  let f1 = 'M120 385';
  for (let x = 120; x < 480; x += 60) f1 += ` Q${x + 30} 428 ${x + 60} 385`;
  let f2 = 'M180 272';
  for (let x = 180; x < 420; x += 40) f2 += ` Q${x + 20} 305 ${x + 40} 272`;
  const candle = (x) =>
    rect(x - 12, 175, 24, 90, WH, 4) + path(`M${x - 12} 205 L${x + 12} 193 M${x - 12} 235 L${x + 12} 223`) + path(tp(DROP, x, 148, 22), WH);
  return (
    ellipse(300, 505, 230, 32, WH) +
    candle(240) + candle(300) + candle(360) +
    rect(120, 360, 360, 140, WH, 20) +
    path(f1) +
    rect(180, 250, 240, 115, WH, 16) +
    path(f2) +
    [170, 235, 300, 365, 430].map((x) => circle(x, 460, 11)).join('') +
    [225, 300, 375].map((x) => circle(x, 335, 9)).join('')
  );
}

function fresa() {
  const seeds = [[210, 340], [300, 335], [390, 340], [190, 410], [255, 400], [345, 400], [410, 410], [240, 465], [360, 465], [300, 505]];
  return (
    rect(290, 95, 20, 80, WH, 8) +
    path('M300 540 C180 500 110 380 130 280 C145 210 230 200 300 220 C370 200 455 210 470 280 C490 380 420 500 300 540 Z', WH) +
    star(300, 205, 100, 40, WH) +
    seeds.map(([x, y]) => ellipse(x, y, 7, 11, BK)).join('')
  );
}

function piruleta() {
  const p = [];
  const turns = 4.5;
  for (let t = 0; t <= turns * 2 * Math.PI; t += 0.12) {
    const r = 8 + (122 * t) / (turns * 2 * Math.PI);
    p.push(`${n2(300 + r * Math.cos(t))} ${n2(230 + r * Math.sin(t))}`);
  }
  return (
    rect(288, 330, 24, 235, WH, 10) +
    circle(300, 230, 140, WH) +
    path('M' + p.join(' L')) +
    poly([[300, 380], [225, 340], [225, 420]], WH) +
    poly([[300, 380], [375, 340], [375, 420]], WH) +
    circle(300, 380, 17, WH) +
    star(90, 90, 28) +
    star(510, 470, 24)
  );
}

function pollito() {
  return (
    path('M300 170 Q290 135 265 140 M300 170 Q312 130 338 138') +
    path('M175 300 Q130 330 150 380 Q180 350 195 330 Z', WH) +
    path('M425 300 Q470 330 450 380 Q420 350 405 330 Z', WH) +
    circle(300, 290, 120, WH) +
    circle(260, 250, 12, BK) +
    circle(340, 250, 12, BK) +
    poly([[280, 278], [320, 278], [300, 305]], WH) +
    circle(232, 290, 14) +
    circle(368, 290, 14) +
    path('M150 340 L190 310 L230 350 L270 310 L310 350 L350 310 L390 350 L430 310 L450 340 C460 455 400 540 300 540 C200 540 140 455 150 340 Z', WH) +
    path('M40 548 L560 548')
  );
}

function cactus() {
  return (
    path('M255 340 L195 340 Q160 340 160 305 L160 245 Q160 215 190 215 Q220 215 220 245 L220 295 L255 295 Z', WH) +
    path('M345 300 L405 300 Q440 300 440 265 L440 205 Q440 175 410 175 Q380 175 380 205 L380 255 L345 255 Z', WH) +
    rect(245, 150, 110, 290, WH, 55) +
    path('M275 300 L275 395 M325 300 L325 395') +
    circle(280, 235, 8, BK) +
    circle(320, 235, 8, BK) +
    path('M285 262 Q300 276 315 262') +
    around(5, (a) => { const [x, y] = pol(20, a, 300, 140); return circle(x, y, 15, WH); }) +
    circle(300, 140, 11, WH) +
    poly([[200, 425], [400, 425], [380, 550], [220, 550]], WH) +
    rect(185, 400, 230, 40, WH, 8) +
    path('M40 550 L560 550')
  );
}

// ---------------------------------------------------------------- MEDIO (tanda 4)

function leon() {
  const C = [300, 270];
  const P = Array.from({ length: 16 }, (_, i) => pol(200, (i + 0.5) * 22.5, ...C));
  const mane = 'M' + P[0].join(' ') + P.map((_, i) => ` A50 50 0 0 1 ${P[(i + 1) % 16].join(' ')}`).join('') + ' Z';
  const lines = P.map((_, i) => {
    const a = (i + 0.5) * 22.5;
    return `M${pol(140, a, ...C).join(' ')} L${pol(188, a, ...C).join(' ')}`;
  }).join(' ');
  const ear = (x) => circle(x, 192, 34, WH) + circle(x, 192, 16);
  return (
    path(mane, WH) +
    path(lines) +
    ear(221) + ear(379) +
    circle(300, 280, 120, WH) +
    ellipse(260, 262, 11, 15, BK) +
    ellipse(340, 262, 11, 15, BK) +
    ellipse(272, 332, 36, 28, WH) +
    ellipse(328, 332, 36, 28, WH) +
    path('M282 298 L318 298 L300 320 Z', BK) +
    circle(258, 330, 3, BK) + circle(250, 342, 3, BK) + circle(342, 330, 3, BK) + circle(350, 342, 3, BK) +
    path('M285 362 Q300 372 315 362')
  );
}

function elefante() {
  const nails = (x) => path(`M${x + 8} 540 Q${x + 16} 526 ${x + 24} 540 M${x + 30} 540 Q${x + 38} 526 ${x + 46} 540`);
  return (
    path('M498 330 Q535 370 520 415') +
    path(tp(DROP, 520, 425, 14, 180), WH) +
    rect(210, 380, 60, 160, WH, 14) +
    rect(390, 380, 60, 160, WH, 14) +
    nails(214) + nails(394) +
    ellipse(330, 350, 170, 120, WH) +
    path('M340 240 Q400 232 440 262 L432 340 Q390 352 340 340 Z', WH) +
    circle(370, 290, 9) + circle(405, 300, 9) + circle(390, 270, 6) +
    path('M115 300 C80 360 90 440 60 470 Q50 492 78 490 C125 470 130 385 165 340 Z', WH) +
    path('M75 470 Q85 475 95 465 M88 440 Q98 445 106 435') +
    circle(190, 270, 100, WH) +
    path('M220 200 C300 150 340 250 320 320 C300 360 240 340 230 310 Z', WH) +
    circle(160, 245, 9, BK) +
    path('M170 345 Q190 360 210 345') +
    path('M30 540 L570 540')
  );
}

function pinguino() {
  const flakes = [[80, 120], [520, 90], [60, 300], [540, 260], [90, 460], [510, 440], [150, 60], [450, 40]];
  const wing = path('M162 290 Q100 380 150 450 Q175 380 180 320 Z', WH);
  return (
    flakes.map(([x, y]) => circle(x, y, 9)).join('') +
    path('M0 545 Q150 520 300 545 Q450 570 600 545') +
    wing + mirror(wing) +
    ellipse(300, 330, 150, 200, WH) +
    ellipse(300, 360, 100, 150, WH) +
    path('M370 315 L395 410 L355 415 L345 325 Z', WH) +
    path('M175 285 Q300 330 425 285 L430 310 Q300 360 170 310 Z', WH) +
    circle(265, 230, 13, BK) +
    circle(335, 230, 13, BK) +
    poly([[282, 255], [318, 255], [300, 282]], WH) +
    ellipse(255, 532, 40, 16, WH) +
    ellipse(345, 532, 40, 16, WH)
  );
}

function rana() {
  const foot = (x) => ellipse(x, 505, 45, 18, WH) + path(`M${x - 18} 495 L${x - 22} 518 M${x} 492 L${x} 520 M${x + 18} 495 L${x + 22} 518`);
  return (
    ellipse(300, 520, 270, 55, WH) +
    path('M490 498 L568 520') +
    ellipse(160, 450, 70, 45, WH) +
    ellipse(440, 450, 70, 45, WH) +
    ellipse(300, 380, 170, 130, WH) +
    ellipse(300, 410, 95, 80, WH) +
    foot(235) + foot(365) +
    ellipse(300, 250, 150, 100, WH) +
    circle(215, 165, 45, WH) +
    circle(385, 165, 45, WH) +
    circle(215, 165, 18, BK) +
    circle(385, 165, 18, BK) +
    circle(285, 225, 4, BK) +
    circle(315, 225, 4, BK) +
    path('M210 275 Q300 335 390 275') +
    circle(190, 280, 14) +
    circle(410, 280, 14) +
    cloud(30, 40, 0.6)
  );
}

function jirafa() {
  const leg = (x) => rect(x - 14, 440, 28, 110, WH, 8) + path(`M${x - 14} 532 L${x + 14} 532`);
  return (
    sun(90, 90, 32) +
    cloud(440, 270, 0.7) +
    path('M112 405 Q90 445 98 480') +
    path(tp(DROP, 98, 490, 14, 180), WH) +
    leg(150) + leg(195) + leg(300) + leg(345) +
    poly([[300, 430], [350, 165], [400, 170], [385, 430]], WH) +
    ellipse(250, 420, 140, 70, WH) +
    [[200, 400, 22, 16], [270, 395, 25, 18], [322, 435, 20, 15], [160, 440, 18, 14], [240, 455, 20, 13], [352, 350, 16, 12], [362, 270, 14, 11], [370, 210, 12, 8]]
      .map(([x, y, rx, ry]) => ellipse(x, y, rx, ry)).join('') +
    path('M375 120 L368 84') + circle(368, 78, 9, WH) +
    path('M405 116 L408 82') + circle(408, 76, 9, WH) +
    ellipse(338, 128, 24, 9, WH, ' transform="rotate(-25 338 128)"') +
    ellipse(400, 150, 62, 36, WH) +
    circle(410, 140, 6, BK) +
    circle(450, 152, 4, BK) +
    path('M430 170 Q445 175 455 165') +
    path('M30 550 L570 550')
  );
}

function unicornio() {
  return (
    star(110, 120, 30) +
    star(520, 110, 22) +
    star(515, 470, 26) +
    poly([[352, 172], [385, 60], [392, 180]], WH) +
    path('M363 138 L388 128 M370 112 L387 105 M377 88 L386 84') +
    poly([[318, 190], [300, 120], [345, 178]], WH) +
    path('M200 540 C190 420 200 300 260 220 C300 170 360 150 400 170 C440 190 470 250 500 290 C520 320 505 350 470 350 C430 350 410 340 380 345 C350 360 340 440 360 540 Z', WH) +
    path('M300 180 C230 170 200 230 190 280 C160 330 190 380 170 430 C150 480 180 520 200 540 L230 540 C230 480 220 400 250 330 C270 270 280 230 320 200 Z', WH) +
    path('M280 195 C240 220 225 270 220 320 M245 250 C215 300 225 370 200 430') +
    path('M395 230 Q410 245 425 230 M400 238 L394 248 M410 241 L410 252 M420 238 L426 248') +
    circle(480, 315, 5, BK) +
    path('M455 338 Q468 334 480 340') +
    circle(420, 285, 14)
  );
}

function helicoptero() {
  return (
    cloud(60, 60, 0.7) +
    cloud(30, 470, 0.8) +
    cloud(420, 480, 0.8) +
    poly([[430, 270], [565, 255], [565, 280], [430, 320]], WH) +
    path('M560 222 L560 278 M532 250 L588 250') + circle(560, 250, 7, WH) +
    rect(290, 176, 20, 30, WH) +
    path('M150 300 C150 220 230 200 300 200 L360 200 C420 200 450 250 450 300 C450 350 420 380 360 380 L220 380 C180 380 150 350 150 300 Z', WH) +
    path('M165 290 C170 240 210 225 250 225 L250 300 Z', WH) +
    rect(275, 230, 50, 45, WH, 8) +
    rect(345, 230, 50, 45, WH, 8) +
    path('M270 300 L430 300') +
    rect(120, 160, 360, 16, WH, 8) +
    circle(300, 168, 12, WH) +
    path('M210 378 L200 427 M380 378 L390 427') +
    rect(150, 425, 300, 14, WH, 7)
  );
}

function faro() {
  const xl = (y) => n2(230 + (32 * (520 - y)) / 320);
  const xr = (y) => n2(370 - (32 * (520 - y)) / 320);
  let sea = 'M0 520';
  for (let x = 0; x < 600; x += 75) sea += ` Q${x + 37.5} 500 ${x + 75} 520`;
  let sea2 = 'M0 565';
  for (let x = 0; x < 600; x += 75) sea2 += ` Q${x + 37.5} 548 ${x + 75} 565`;
  return (
    poly([[340, 140], [570, 85], [570, 195]], WH) +
    poly([[260, 140], [30, 85], [30, 195]], WH) +
    poly([[230, 520], [262, 200], [338, 200], [370, 520]], WH) +
    path([270, 330, 400, 460].map((y) => `M${xl(y)} ${y} L${xr(y)} ${y}`).join(' ')) +
    rect(288, 285, 24, 32, WH, 10) +
    path('M282 520 L282 478 Q300 455 318 478 L318 520') +
    rect(260, 120, 80, 62, WH) +
    path('M287 120 L287 182 M313 120 L313 182') +
    poly([[245, 122], [300, 72], [355, 122]], WH) +
    circle(300, 66, 8, WH) +
    rect(235, 180, 130, 22, WH, 4) +
    path('M255 180 L255 202 M280 180 L280 202 M320 180 L320 202 M345 180 L345 202') +
    path('M80 270 Q95 255 110 270 Q125 255 140 270 M460 300 Q472 288 484 300 Q496 288 508 300') +
    path('M140 520 Q160 470 225 478 Q260 448 320 468 Q385 452 420 488 Q452 500 465 520 Z', WH) +
    path(sea + ' L600 600 L0 600 Z', WH) +
    path(sea2)
  );
}

// ---------------------------------------------------------------- DIFÍCIL (tanda 4)

function copoNieve() {
  const C = 300;
  const dia = 'M0 0 L11 -38 L0 -76 L-11 -38 Z';
  const arm =
    path(tp(dia, 0, -140, 1, 45), WH) + path(tp(dia, 0, -140, 1, -45), WH) +
    path(tp(dia, 0, -212, 0.65, 45), WH) + path(tp(dia, 0, -212, 0.65, -45), WH) +
    path('M0 -55 L16 -160 L0 -272 L-16 -160 Z', WH) +
    path('M0 -80 L0 -250') +
    circle(0, -160, 5, WH);
  return (
    circle(C, C, 285, WH) +
    circle(C, C, 230) +
    poly(Array.from({ length: 6 }, (_, i) => pol(110, 30 + i * 60, C, C))) +
    around(6, (a) => rot(a, path('M0 -122 L14 -150 L0 -180 L-14 -150 Z', WH) + circle(0, -258, 9, WH)), 30) +
    around(12, (a) => { const [x, y] = pol(205, a, C, C); return circle(x, y, 6, WH); }, 15) +
    around(6, (a) => rot(a, arm)) +
    poly(Array.from({ length: 6 }, (_, i) => pol(58, i * 60, C, C)), WH) +
    poly(Array.from({ length: 6 }, (_, i) => pol(38, 30 + i * 60, C, C)), WH) +
    circle(C, C, 16, WH)
  );
}

function mandalaPetalos() {
  const C = 300;
  return (
    circle(C, C, 285, WH) +
    around(12, (a) => rot(a,
      path('M0 -150 C62 -190 62 -255 0 -282 C-62 -255 -62 -190 0 -150 Z', WH) +
      path('M0 -172 C36 -200 36 -242 0 -262 C-36 -242 -36 -200 0 -172 Z', WH) +
      path('M0 -185 L0 -250'))) +
    around(12, (a) => rot(a,
      path('M0 -110 C46 -140 46 -196 0 -218 C-46 -196 -46 -140 0 -110 Z', WH) +
      circle(0, -165, 14, WH) + circle(0, -165, 5, BK)), 15) +
    around(24, (a) => poly([pol(100, a - 7, C, C), pol(136, a, C, C), pol(100, a + 7, C, C)], WH)) +
    circle(C, C, 112, WH) +
    around(24, (a) => { const [x, y] = pol(100, a, C, C); return circle(x, y, 5, WH); }, 7.5) +
    around(8, (a) => rot(a, path('M0 -26 C26 -46 26 -80 0 -92 C-26 -80 -26 -46 0 -26 Z', WH))) +
    around(8, (a) => rot(a, path('M0 -26 C16 -40 16 -62 0 -70 C-16 -62 -16 -40 0 -26 Z', WH)), 22.5) +
    circle(C, C, 30, WH) +
    around(6, (a) => { const [x, y] = pol(16, a, C, C); return circle(x, y, 4, BK); })
  );
}

function buhoZen() {
  let scales = '';
  for (let y = 300, row = 0; y < 545; y += 22, row++)
    for (let x = 160 + (row % 2) * 15; x < 440; x += 30) scales += `M${x} ${y} Q${x + 15} ${y + 24} ${x + 30} ${y} `;
  const eye = (cx) =>
    circle(cx, 230, 70, WH) +
    around(20, (a) => `<path d="M${pol(50, a, cx, 230).join(' ')} L${pol(68, a, cx, 230).join(' ')}"/>`) +
    circle(cx, 230, 48, WH) +
    circle(cx, 230, 34) +
    circle(cx, 230, 20, BK) +
    circle(cx + 7, 222, 6, WH);
  const wing = path('M140 300 C100 380 130 470 200 500 C190 420 190 360 140 300 Z', WH) +
    path('M150 340 Q165 355 172 375 M150 380 Q170 398 178 422 M158 420 Q176 440 186 465');
  const tuft = poly([[180, 160], [160, 60], [245, 120]], WH) + path('M185 140 L175 90 M205 135 L190 85');
  return {
    defs: '<clipPath id="bz-belly"><ellipse cx="300" cy="410" rx="120" ry="120"/></clipPath>',
    body:
      tuft + mirror(tuft) +
      path('M300 90 C420 90 470 190 470 320 C470 460 400 540 300 540 C200 540 130 460 130 320 C130 190 180 90 300 90 Z', WH) +
      ellipse(300, 410, 120, 120, WH) +
      `<g clip-path="url(#bz-belly)">${path(scales)}</g>` +
      ellipse(300, 410, 120, 120) +
      wing + mirror(wing) +
      circle(270, 132, 6) + circle(300, 122, 6) + circle(330, 132, 6) +
      eye(235) + eye(365) +
      poly([[285, 272], [315, 272], [300, 312]], WH) +
      path(tp(DROP, 70, 520, 26, -60), WH) +
      path(tp(DROP, 530, 520, 26, 60), WH) +
      rect(40, 528, 520, 26, WH, 13) +
      path('M250 530 L245 548 M262 530 L262 550 M274 530 L280 548 M326 530 L320 548 M338 530 L338 550 M350 530 L355 548'),
  };
}

function gatoZen() {
  const cat = 'M200 540 C150 500 150 400 190 340 C170 300 170 250 185 210 L170 110 L240 160 C270 150 330 150 360 160 L430 110 L415 210 C430 250 430 300 410 340 C450 400 450 500 400 540 Z';
  const bounds = [345, 380, 440, 495, 580];
  const band = (y1, y2) => `M-10 ${y1} Q300 ${y1 + 30} 610 ${y1} L610 ${y2} Q300 ${y2 + 30} -10 ${y2} Z`;
  let defs = `<clipPath id="gz-cat"><path d="${cat}"/></clipPath>`;
  bounds.slice(0, -1).forEach((y, i) => (defs += `<clipPath id="gz-b${i}"><path d="${band(y, bounds[i + 1])}"/></clipPath>`));
  let collar = '';
  for (let x = 150; x <= 450; x += 22) collar += circle(x, 375, 5);
  const zz = [];
  for (let x = 140; x <= 460; x += 25) zz.push(`${x} ${(x / 25) % 2 < 1 ? 400 : 440}`);
  let dots = '';
  for (let y = 465, r = 0; y < 520; y += 22, r++) for (let x = 140 + (r % 2) * 11; x < 460; x += 22) dots += circle(x, y, 6);
  let scales = '';
  for (let y = 570, r = 0; y >= 505; y -= 16, r++) for (let x = 140 + (r % 2) * 12; x < 470; x += 24) scales += circle(x, y, 12, WH);
  const curves = bounds.slice(0, -1).map((y) => `M-10 ${y} Q300 ${y + 30} 610 ${y}`).join(' ');
  const eye = 'M235 250 Q260 228 285 250 Q260 272 235 250 Z';
  const ear = poly([[186, 140], [193, 190], [222, 165]]);
  return {
    defs,
    body:
      path('M400 525 C480 525 545 485 525 400 C515 370 485 380 495 400 C510 450 475 495 400 495 Z', WH) +
      path('M500 416 L526 423 M499 451 L521 458') +
      path(cat, WH) +
      `<g clip-path="url(#gz-cat)">` +
      `<g clip-path="url(#gz-b0)">${collar}</g>` +
      `<g clip-path="url(#gz-b1)">${path('M' + zz.join(' L'))}</g>` +
      `<g clip-path="url(#gz-b2)">${dots}</g>` +
      `<g clip-path="url(#gz-b3)">${scales}</g>` +
      path(curves) +
      `</g>` +
      path(cat) +
      circle(300, 398, 14, WH) + path('M290 400 L310 400') +
      ear + mirror(ear) +
      path('M285 175 L290 205 M300 172 L300 208 M315 175 L310 205') +
      path(eye, WH) + ellipse(260, 250, 5, 13, BK) +
      mirror(path(eye, WH)) + ellipse(340, 250, 5, 13, BK) +
      poly([[290, 285], [310, 285], [300, 297]], BK) +
      path('M300 297 Q300 310 285 312 M300 297 Q300 310 315 312') +
      path('M240 290 L190 282 M240 300 L192 306 M360 290 L410 282 M360 300 L408 306'),
  };
}

function fondoMarino() {
  const r = rng(7);
  let sand = '';
  for (let i = 0; i < 70; i++) sand += circle(n2(30 + r() * 540), n2(505 + r() * 65), 3);
  const fish = (x, y, s) =>
    path(tp('M45 0 L75 -25 L75 25 Z', x, y, s), WH) +
    path(tp('M-50 0 C-30 -32 30 -32 50 0 C30 32 -30 32 -50 0 Z', x, y, s), WH) +
    path(tp('M-10 -22 Q-18 0 -10 22 M12 -22 Q4 0 12 22', x, y, s)) +
    circle(n2(x - 30 * s), n2(y - 5 * s), n2(Math.abs(s) * 5), BK);
  return {
    defs: '<clipPath id="fm-frame"><rect x="20" y="20" width="560" height="560" rx="30"/></clipPath>',
    body:
      `<g clip-path="url(#fm-frame)">` +
      path('M20 60 Q90 40 160 60 T300 60 T440 60 T580 60') +
      path('M80 490 C60 420 110 380 80 300 C70 270 100 250 95 230 C120 280 100 320 115 360 C130 410 95 440 110 490 Z', WH) +
      path('M520 490 C540 420 490 380 520 300 C530 270 500 250 505 230 C480 280 500 320 485 360 C470 410 505 440 490 490 Z', WH) +
      circle(395, 465, 22, WH) + circle(428, 448, 24, WH) + circle(455, 472, 20, WH) + circle(372, 480, 16, WH) +
      path('M20 480 Q160 450 300 480 T580 480 L580 580 L20 580 Z', WH) +
      sand +
      star(230, 530, 38, 16, WH) + circle(230, 530, 6) +
      path('M350 552 Q350 502 390 497 Q430 502 430 552 Z', WH) +
      path('M390 552 L390 502 M370 552 L362 507 M410 552 L418 507') +
      fish(200, 170, 1.1) + fish(430, 240, -1) + fish(260, 330, 0.8) + fish(410, 390, -0.7) + fish(345, 105, -0.6) +
      circle(470, 80, 10) + circle(482, 110, 7) + circle(468, 135, 5) + circle(150, 280, 8) + circle(160, 250, 5) +
      `</g>` +
      rect(20, 20, 560, 560, null, 30),
  };
}

function colmena() {
  const R = 42;
  const r = rng(11);
  let hex = '';
  const hx = (cx, cy, rr) => poly(Array.from({ length: 6 }, (_, k) => pol(rr, 30 + 60 * k, cx, cy)));
  for (let i = 0; i * 1.5 * R < 640; i++) {
    for (let j = -1; j * Math.sqrt(3) * R < 640; j++) {
      const cx = n2(i * 1.5 * R);
      const cy = n2(j * Math.sqrt(3) * R + (i % 2) * (Math.sqrt(3) * R) / 2);
      hex += hx(cx, cy, R);
      const v = r();
      if (v < 0.4) hex += hx(cx, cy, 24);
      else if (v < 0.6) hex += circle(cx, cy, 10);
    }
  }
  const bee = (x, y, a) =>
    `<g transform="translate(${x} ${y}) rotate(${a})">` +
    ellipse(-5, -32, 18, 26, WH) + ellipse(17, -30, 16, 24, WH) +
    poly([[40, -6], [60, 0], [40, 6]], WH) +
    ellipse(0, 0, 42, 28, WH) +
    path('M-15 -26 Q-6 0 -15 26 M5 -27 Q13 0 5 27 M22 -22 Q30 0 22 22') +
    path('M-50 -16 Q-58 -40 -68 -42 M-42 -18 Q-42 -42 -50 -50') +
    circle(-46, 0, 20, WH) + circle(-52, -5, 3, BK) + path('M-58 6 Q-52 12 -45 8') +
    `</g>`;
  return {
    defs: '<clipPath id="co-frame"><rect x="30" y="30" width="540" height="540" rx="40"/></clipPath>',
    body:
      `<g clip-path="url(#co-frame)">${hex}` +
      bee(180, 170, -15) + bee(420, 300, 10) + bee(230, 450, -5) +
      `</g>` +
      rect(30, 30, 540, 540, null, 40),
  };
}

function olas() {
  let out = '';
  for (let row = 0, y = -28; y < 660; y += 28, row++) {
    for (let x = (row % 2) * 56 - 56; x < 660; x += 112) {
      out += circle(x, y, 56, WH) + circle(x, y, 43) + circle(x, y, 30) + circle(x, y, 17);
    }
  }
  return {
    defs: '<clipPath id="ol-frame"><rect x="30" y="30" width="540" height="540" rx="40"/></clipPath>',
    body: `<g clip-path="url(#ol-frame)">${out}</g>` + rect(30, 30, 540, 540, null, 40),
  };
}

function mosaicoFlores() {
  const S = 135;
  let out = '';
  const cup = 'M-30 -40 L-15 -20 L0 -45 L15 -20 L30 -40 L30 -5 Q0 30 -30 -5 Z';
  const variants = [
    (cx, cy) => around(8, (a) => rot(a, ellipse(0, -34, 12, 22, WH), cx, cy)) + circle(cx, cy, 16, WH) + circle(cx, cy, 5, BK),
    (cx, cy) =>
      around(4, (a) => rot(a, path('M0 -10 C25 -30 25 -55 0 -58 C-25 -55 -25 -30 0 -10 Z', WH), cx, cy)) +
      around(4, (a) => rot(a, path('M0 -14 C12 -25 12 -40 0 -45 C-12 -40 -12 -25 0 -14 Z', WH), cx, cy), 45) +
      circle(cx, cy, 14, WH),
    (cx, cy) =>
      path(tp('M0 0 L0 55', cx, cy, 1)) +
      path(tp('M0 50 C-30 30 -35 10 -30 0 C-10 15 -5 35 0 50 Z', cx, cy, 1), WH) +
      path(tp('M0 50 C30 30 35 10 30 0 C10 15 5 35 0 50 Z', cx, cy, 1), WH) +
      path(tp(cup, cx, cy - 10, 1), WH),
    (cx, cy) =>
      around(12, (a) => poly([pol(26, a - 12, cx, cy), pol(52, a, cx, cy), pol(26, a + 12, cx, cy)], WH)) +
      circle(cx, cy, 30, WH) + circle(cx, cy, 18) + circle(cx, cy, 6, BK),
  ];
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 4; j++) {
      const x = 30 + i * S;
      const y = 30 + j * S;
      out += rect(x, y, S, S, WH) + variants[(i + j * 3) % 4](x + S / 2, y + S / 2);
    }
  for (let i = 0; i <= 4; i++) for (let j = 0; j <= 4; j++) out += circle(30 + i * S, 30 + j * S, 12, WH);
  return {
    defs: '<clipPath id="mf-frame"><rect x="30" y="30" width="540" height="540"/></clipPath>',
    body: `<g clip-path="url(#mf-frame)">${out}</g>` + rect(30, 30, 540, 540),
  };
}

// ---------------------------------------------------------------- catálogo

export const LEVELS = {
  facil: { name: 'Fácil', stars: 1, stroke: 7 },
  medio: { name: 'Medio', stars: 2, stroke: 4.5 },
  dificil: { name: 'Difícil', stars: 3, stroke: 2.8 },
  foto: { name: 'Mis fotos', stars: 0, stroke: 0 },
};

export const DRAWINGS = [
  { id: 'sol', name: 'Sol', level: 'facil', make: sol },
  { id: 'casa', name: 'Casa', level: 'facil', make: casa },
  { id: 'pez', name: 'Pez', level: 'facil', make: pez },
  { id: 'flor', name: 'Flor', level: 'facil', make: flor },
  { id: 'corazon', name: 'Corazón', level: 'facil', make: corazon },
  { id: 'estrella', name: 'Estrella', level: 'facil', make: estrella },
  { id: 'manzana', name: 'Manzana', level: 'facil', make: manzana },
  { id: 'globos', name: 'Globos', level: 'facil', make: globos },
  { id: 'helado', name: 'Helado', level: 'facil', make: helado },
  { id: 'arcoiris', name: 'Arcoíris', level: 'facil', make: arcoiris },
  { id: 'luna', name: 'Luna', level: 'facil', make: luna },
  { id: 'seta', name: 'Seta', level: 'facil', make: seta },
  { id: 'caracol', name: 'Caracol', level: 'facil', make: caracol },
  { id: 'cupcake', name: 'Magdalena', level: 'facil', make: cupcake },
  { id: 'mariquita', name: 'Mariquita', level: 'facil', make: mariquita },
  { id: 'arbol', name: 'Árbol', level: 'facil', make: arbol },
  { id: 'pelota', name: 'Pelota de playa', level: 'facil', make: pelota },
  { id: 'regalo', name: 'Regalo', level: 'facil', make: regalo },
  { id: 'nube', name: 'Nube', level: 'facil', make: nube },
  { id: 'pato', name: 'Patito', level: 'facil', make: pato },
  { id: 'cometa', name: 'Cometa', level: 'facil', make: cometa },
  { id: 'tarta', name: 'Tarta', level: 'facil', make: tarta },
  { id: 'fresa', name: 'Fresa', level: 'facil', make: fresa },
  { id: 'piruleta', name: 'Piruleta', level: 'facil', make: piruleta },
  { id: 'pollito', name: 'Pollito', level: 'facil', make: pollito },
  { id: 'cactus', name: 'Cactus', level: 'facil', make: cactus },
  { id: 'gato', name: 'Gato', level: 'medio', make: gato },
  { id: 'coche', name: 'Coche', level: 'medio', make: coche },
  { id: 'cohete', name: 'Cohete', level: 'medio', make: cohete },
  { id: 'mariposa', name: 'Mariposa', level: 'medio', make: mariposa },
  { id: 'tortuga', name: 'Tortuga', level: 'medio', make: tortuga },
  { id: 'barco', name: 'Barco', level: 'medio', make: barco },
  { id: 'buho', name: 'Búho', level: 'medio', make: buho },
  { id: 'pulpo', name: 'Pulpo', level: 'medio', make: pulpo },
  { id: 'castillo', name: 'Castillo', level: 'medio', make: castillo },
  { id: 'tren', name: 'Tren', level: 'medio', make: tren },
  { id: 'perro', name: 'Perro', level: 'medio', make: perro },
  { id: 'conejo', name: 'Conejo', level: 'medio', make: conejo },
  { id: 'ballena', name: 'Ballena', level: 'medio', make: ballena },
  { id: 'abeja', name: 'Abeja', level: 'medio', make: abeja },
  { id: 'avion', name: 'Avión', level: 'medio', make: avion },
  { id: 'robot', name: 'Robot', level: 'medio', make: robot },
  { id: 'dinosaurio', name: 'Dinosaurio', level: 'medio', make: dinosaurio },
  { id: 'oso', name: 'Osito', level: 'medio', make: oso },
  { id: 'leon', name: 'León', level: 'medio', make: leon },
  { id: 'elefante', name: 'Elefante', level: 'medio', make: elefante },
  { id: 'pinguino', name: 'Pingüino', level: 'medio', make: pinguino },
  { id: 'rana', name: 'Rana', level: 'medio', make: rana },
  { id: 'jirafa', name: 'Jirafa', level: 'medio', make: jirafa },
  { id: 'unicornio', name: 'Unicornio', level: 'medio', make: unicornio },
  { id: 'helicoptero', name: 'Helicóptero', level: 'medio', make: helicoptero },
  { id: 'faro', name: 'Faro', level: 'medio', make: faro },
  { id: 'mandala-flor', name: 'Mandala flor', level: 'dificil', make: mandalaFlor },
  { id: 'mandala-geo', name: 'Mandala geométrico', level: 'dificil', make: mandalaGeo },
  { id: 'mandala-estrella', name: 'Mandala estrella', level: 'dificil', make: mandalaEstrella },
  { id: 'mandala-corazones', name: 'Mandala corazones', level: 'dificil', make: mandalaCorazones },
  { id: 'pez-escamas', name: 'Pez de escamas', level: 'dificil', make: pezEscamas },
  { id: 'tortuga-zen', name: 'Tortuga de hexágonos', level: 'dificil', make: tortugaZen },
  { id: 'mosaico', name: 'Mosaico', level: 'dificil', make: mosaico },
  { id: 'vidriera', name: 'Vidriera', level: 'dificil', make: vidriera },
  { id: 'ciudad', name: 'Ciudad', level: 'dificil', make: ciudad },
  { id: 'jardin', name: 'Jardín', level: 'dificil', make: jardin },
  { id: 'mandala-sol', name: 'Mandala sol', level: 'dificil', make: mandalaSol },
  { id: 'mandala-hojas', name: 'Mandala hojas', level: 'dificil', make: mandalaHojas },
  { id: 'mariposa-zen', name: 'Mariposa de patrones', level: 'dificil', make: mariposaZen },
  { id: 'zorro', name: 'Zorro geométrico', level: 'dificil', make: zorroGeo },
  { id: 'montanas', name: 'Montañas', level: 'dificil', make: montanas },
  { id: 'pavo-real', name: 'Pavo real', level: 'dificil', make: pavoReal },
  { id: 'corazon-zen', name: 'Corazón de patrones', level: 'dificil', make: corazonZen },
  { id: 'mosaico-triangulos', name: 'Mosaico de triángulos', level: 'dificil', make: mosaicoTriangulos },
  { id: 'copo-nieve', name: 'Copo de nieve', level: 'dificil', make: copoNieve },
  { id: 'mandala-petalos', name: 'Mandala pétalos', level: 'dificil', make: mandalaPetalos },
  { id: 'buho-zen', name: 'Búho de patrones', level: 'dificil', make: buhoZen },
  { id: 'gato-zen', name: 'Gato de patrones', level: 'dificil', make: gatoZen },
  { id: 'fondo-marino', name: 'Fondo marino', level: 'dificil', make: fondoMarino },
  { id: 'colmena', name: 'Colmena', level: 'dificil', make: colmena },
  { id: 'olas', name: 'Olas', level: 'dificil', make: olas },
  { id: 'mosaico-flores', name: 'Mosaico de flores', level: 'dificil', make: mosaicoFlores },
];

// Nombre de cada dibujo en inglés (para el ajuste «Idioma de las palabras»).
export const EN_NAMES = {
  sol: 'Sun', casa: 'House', pez: 'Fish', flor: 'Flower', corazon: 'Heart', estrella: 'Star',
  manzana: 'Apple', globos: 'Balloons', helado: 'Ice cream', arcoiris: 'Rainbow', luna: 'Moon',
  seta: 'Mushroom', caracol: 'Snail', cupcake: 'Cupcake', mariquita: 'Ladybird', arbol: 'Tree',
  pelota: 'Beach ball', regalo: 'Present', nube: 'Cloud', pato: 'Duckling', cometa: 'Kite',
  tarta: 'Cake', fresa: 'Strawberry', piruleta: 'Lollipop', pollito: 'Chick', cactus: 'Cactus',
  gato: 'Cat', coche: 'Car', cohete: 'Rocket', mariposa: 'Butterfly', tortuga: 'Turtle',
  barco: 'Boat', buho: 'Owl', pulpo: 'Octopus', castillo: 'Castle', tren: 'Train', perro: 'Dog',
  conejo: 'Rabbit', ballena: 'Whale', abeja: 'Bee', avion: 'Plane', robot: 'Robot',
  dinosaurio: 'Dinosaur', oso: 'Teddy bear', leon: 'Lion', elefante: 'Elephant',
  pinguino: 'Penguin', rana: 'Frog', jirafa: 'Giraffe', unicornio: 'Unicorn',
  helicoptero: 'Helicopter', faro: 'Lighthouse', 'mandala-flor': 'Flower mandala',
  'mandala-geo': 'Geometric mandala', 'mandala-estrella': 'Star mandala',
  'mandala-corazones': 'Hearts mandala', 'pez-escamas': 'Scaly fish',
  'tortuga-zen': 'Hexagon turtle', mosaico: 'Mosaic', vidriera: 'Stained glass', ciudad: 'City',
  jardin: 'Garden', 'mandala-sol': 'Sun mandala', 'mandala-hojas': 'Leaves mandala',
  'mariposa-zen': 'Patterned butterfly', zorro: 'Geometric fox', montanas: 'Mountains',
  'pavo-real': 'Peacock', 'corazon-zen': 'Patterned heart', 'mosaico-triangulos': 'Triangle mosaic',
  'copo-nieve': 'Snowflake', 'mandala-petalos': 'Petals mandala', 'buho-zen': 'Patterned owl',
  'gato-zen': 'Patterned cat', 'fondo-marino': 'Seabed', colmena: 'Beehive', olas: 'Waves',
  'mosaico-flores': 'Flower mosaic',
};

// Colorear por números: un punto dentro de cada zona (en el viewBox de 600x600) y el
// color que le toca. Las zonas sin punto (el fondo, las nubes…) se pintan como se quiera.
export const GUIDES = {
  sol: [[299,148,'Naranja'], [223,168,'Naranja'], [376,168,'Naranja'], [299,218,'Amarillo'], [168,223,'Naranja'], [431,223,'Naranja'], [148,299,'Naranja'], [452,299,'Naranja'], [215,325,'Rosa'], [385,325,'Rosa'], [168,376,'Naranja'], [431,376,'Naranja'], [223,431,'Naranja'], [376,431,'Naranja'], [299,452,'Naranja']],
  casa: [[230,233,'Rojo'], [402,162,'Marrón'], [299,215,'Azul claro'], [199,460,'Amarillo'], [192,347,'Azul claro'], [227,347,'Azul claro'], [372,347,'Azul claro'], [407,347,'Azul claro'], [192,382,'Azul claro'], [227,382,'Azul claro'], [372,382,'Azul claro'], [407,382,'Azul claro'], [299,439,'Marrón']],
  pez: [[290,186,'Amarillo'], [332,299,'Naranja'], [496,299,'Naranja'], [306,409,'Amarillo']],
  flor: [[299,112,'Rosa'], [208,167,'Rosa'], [392,167,'Rosa'], [299,182,'Amarillo'], [392,272,'Rosa'], [208,272,'Rosa'], [296,326,'Rosa'], [368,345,'Verde'], [233,385,'Verde'], [299,379,'Verde'], [224,458,'Marrón'], [277,524,'Naranja']],
  corazon: [[503,113,'Rosa'], [107,125,'Rosa'], [428,256,'Rojo'], [200,352,'Rosa'], [400,352,'Rosa'], [86,496,'Rosa'], [514,503,'Rosa']],
  estrella: [[89,95,'Naranja'], [519,110,'Naranja'], [299,241,'Amarillo'], [239,344,'Rosa'], [359,344,'Rosa'], [514,505,'Naranja'], [89,499,'Naranja']],
  manzana: [[305,139,'Marrón'], [389,142,'Verde'], [379,254,'Rojo']],
  globos: [[428,177,'Azul'], [185,166,'Rojo'], [304,265,'Amarillo'], [269,521,'Rosa'], [331,521,'Rosa']],
  helado: [[299,95,'Rojo'], [279,152,'Marrón'], [290,232,'Rosa'], [245,361,'Canela'], [281,361,'Canela'], [317,361,'Canela'], [353,361,'Canela'], [263,379,'Canela'], [299,379,'Canela'], [335,379,'Canela'], [281,397,'Canela'], [317,397,'Canela'], [263,415,'Canela'], [299,415,'Canela'], [335,415,'Canela'], [281,433,'Canela'], [317,433,'Canela'], [299,451,'Canela'], [281,469,'Canela'], [317,469,'Canela'], [299,487,'Canela'], [299,523,'Canela']],
  arcoiris: [[509,89,'Amarillo'], [494,343,'Rojo'], [137,359,'Amarillo'], [248,297,'Azul']],
  luna: [[449,95,'Naranja'], [205,410,'Amarillo'], [530,235,'Naranja'], [127,317,'Rosa'], [479,500,'Naranja'], [110,530,'Naranja']],
  seta: [[344,308,'Rojo'], [259,484,'Canela']],
  caracol: [[500,90,'Amarillo'], [424,241,'Naranja'], [134,388,'Verde claro']],
  cupcake: [[100,119,'Amarillo'], [299,161,'Rojo'], [335,278,'Rosa'], [217,388,'Azul claro'], [383,388,'Azul claro'], [259,392,'Azul claro'], [341,392,'Azul claro'], [299,392,'Azul claro'], [490,479,'Amarillo']],
  mariquita: [[299,93,'Negro'], [248,323,'Rojo'], [352,323,'Rojo'], [209,254,'Negro'], [389,254,'Negro'], [190,374,'Negro'], [410,374,'Negro'], [257,455,'Negro'], [341,455,'Negro'], [214,526,'Verde']],
  arbol: [[325,235,'Verde'], [329,149,'Rojo'], [200,205,'Rojo'], [419,224,'Rojo'], [260,290,'Rojo'], [380,299,'Rojo'], [296,526,'Marrón']],
  pelota: [[89,89,'Amarillo'], [299,284,'Azul'], [173,278,'Amarillo'], [427,278,'Amarillo'], [109,268,'Rojo'], [490,268,'Rojo'], [269,535,'Gris']],
  regalo: [[520,100,'Amarillo'], [223,176,'Rojo'], [376,176,'Rojo'], [299,197,'Rojo'], [145,235,'Azul'], [390,235,'Azul'], [299,242,'Rojo'], [233,337,'Azul'], [299,295,'Rojo'], [365,338,'Azul'], [150,400,'Rojo'], [345,400,'Rojo'], [238,456,'Azul'], [369,464,'Azul']],
  nube: [[299,169,'Azul claro'], [220,245,'Rosa'], [380,245,'Rosa'], [179,382,'Azul'], [419,382,'Azul'], [299,412,'Azul'], [239,502,'Azul'], [359,502,'Azul']],
  pato: [[355,230,'Amarillo'], [476,261,'Naranja'], [371,280,'Rosa'], [464,278,'Naranja'], [152,314,'Amarillo'], [403,383,'Amarillo'], [280,386,'Naranja'], [49,494,'Celeste'], [40,564,'Azul']],
  cometa: [[223,200,'Rojo'], [376,200,'Azul'], [232,264,'Amarillo'], [367,264,'Verde']],
  tarta: [[239,153,'Naranja'], [299,153,'Naranja'], [359,153,'Naranja'], [239,212,'Azul claro'], [299,212,'Azul claro'], [359,212,'Azul claro'], [200,268,'Rosa'], [262,317,'Marrón'], [149,383,'Rosa'], [202,436,'Marrón'], [248,518,'Gris']],
  fresa: [[299,204,'Verde'], [187,283,'Rojo']],
  piruleta: [[89,89,'Amarillo'], [188,181,'Rosa'], [249,380,'Azul claro'], [350,380,'Azul claro'], [299,379,'Azul'], [299,409,'Azul'], [509,470,'Amarillo']],
  pollito: [[299,212,'Amarillo'], [232,290,'Rosa'], [368,290,'Rosa'], [280,438,'Canela']],
  cactus: [[278,133,'Rosa'], [320,131,'Rosa'], [299,201,'Verde'], [407,266,'Verde'], [192,307,'Verde'], [204,419,'Marrón'], [266,494,'Naranja']],
  // ---- nivel medio
  gato: [[229,123,'Naranja'], [370,123,'Naranja'], [241,152,'Rosa'], [358,152,'Rosa'], [299,183,'Naranja'], [256,215,'Verde'], [334,213,'Verde'], [299,335,'Amarillo'], [238,449,'Naranja'], [446,469,'Naranja'], [130,476,'Azul'], [94,475,'Azul'], [98,506,'Azul'], [141,506,'Azul'], [104,540,'Azul'], [141,538,'Azul']],
  coche: [[89,100,'Amarillo'], [256,376,'Rojo'], [365,380,'Rojo'], [262,275,'Azul claro'], [370,275,'Azul claro'], [532,350,'Amarillo'], [155,381,'Negro'], [411,434,'Negro'], [152,426,'Gris'], [444,402,'Gris'], [62,407,'Gris'], [522,407,'Gris']],
  cohete: [[299,122,'Rojo'], [479,90,'Amarillo'], [108,118,'Morado'], [173,106,'Naranja'], [128,169,'Naranja'], [52,151,'Naranja'], [257,289,'Rojo'], [286,197,'Gris'], [299,230,'Azul claro'], [539,250,'Amarillo'], [80,329,'Amarillo'], [202,394,'Azul'], [398,394,'Azul'], [242,334,'Azul'], [314,334,'Azul'], [253,374,'Azul'], [325,374,'Azul'], [268,416,'Gris'], [299,538,'Amarillo'], [299,449,'Naranja'], [499,470,'Amarillo']],
  mariposa: [[178,247,'Morado'], [421,247,'Morado'], [140,151,'Amarillo'], [440,151,'Amarillo'], [149,178,'Rosa'], [449,178,'Rosa'], [299,182,'Marrón'], [227,238,'Amarillo'], [371,238,'Amarillo'], [140,232,'Rosa'], [460,232,'Rosa'], [299,255,'Marrón'], [299,287,'Marrón'], [253,385,'Lila'], [347,385,'Lila'], [299,322,'Marrón'], [250,344,'Rosa'], [350,344,'Rosa'], [299,357,'Marrón'], [199,407,'Amarillo'], [400,407,'Amarillo'], [299,389,'Marrón'], [299,419,'Marrón']],
  tortuga: [[89,89,'Amarillo'], [290,254,'Verde claro'], [229,282,'Verde'], [370,282,'Verde'], [511,299,'Verde claro'], [298,314,'Verde claro'], [158,357,'Verde'], [375,357,'Verde'], [509,365,'Verde claro'], [285,380,'Verde claro'], [121,416,'Marrón'], [176,416,'Marrón'], [236,416,'Marrón'], [296,416,'Marrón'], [356,416,'Marrón'], [416,416,'Marrón'], [470,416,'Marrón'], [166,449,'Verde claro'], [415,449,'Verde claro']],
  barco: [[89,94,'Amarillo'], [317,89,'Rojo'], [341,220,'Azul claro'], [259,241,'Rojo'], [370,311,'Naranja'], [233,320,'Amarillo'], [120,410,'Marrón'], [168,446,'Marrón'], [299,448,'Marrón'], [370,448,'Marrón'], [44,487,'Celeste'], [40,560,'Azul']],
  buho: [[500,59,'Amarillo'], [79,80,'Amarillo'], [210,147,'Marrón'], [389,147,'Marrón'], [299,176,'Marrón'], [299,227,'Naranja'], [197,283,'Canela'], [317,283,'Canela'], [230,243,'Amarillo'], [350,243,'Amarillo'], [159,358,'Marrón'], [440,358,'Marrón'], [211,337,'Canela'], [389,337,'Canela'], [299,312,'Melocotón'], [283,324,'Melocotón'], [324,326,'Melocotón'], [272,347,'Melocotón'], [308,348,'Melocotón'], [344,347,'Melocotón'], [241,348,'Melocotón'], [254,370,'Melocotón'], [290,370,'Melocotón'], [326,370,'Melocotón'], [362,370,'Melocotón'], [236,392,'Melocotón'], [272,392,'Melocotón'], [308,392,'Melocotón'], [344,392,'Melocotón'], [377,392,'Melocotón'], [221,414,'Melocotón'], [254,413,'Melocotón'], [290,413,'Melocotón'], [326,413,'Melocotón'], [362,413,'Melocotón'], [236,436,'Melocotón'], [272,436,'Melocotón'], [308,436,'Melocotón'], [344,436,'Melocotón'], [376,436,'Melocotón'], [254,458,'Melocotón'], [290,458,'Melocotón'], [326,458,'Melocotón'], [362,458,'Melocotón'], [272,479,'Melocotón'], [308,479,'Melocotón'], [344,479,'Melocotón'], [293,499,'Melocotón'], [244,515,'Melocotón'], [260,517,'Melocotón'], [278,518,'Melocotón'], [319,518,'Melocotón'], [337,515,'Melocotón'], [355,517,'Melocotón'], [206,523,'Melocotón'], [380,523,'Melocotón'], [297,529,'Melocotón']],
  pulpo: [[299,172,'Morado'], [329,118,'Lila'], [239,140,'Lila'], [215,284,'Rosa'], [385,284,'Rosa'], [161,322,'Morado'], [439,322,'Morado'], [116,456,'Morado'], [484,456,'Morado'], [249,416,'Morado'], [350,416,'Morado']],
  castillo: [[140,122,'Rojo'], [460,122,'Rojo'], [139,460,'Gris'], [460,460,'Gris'], [314,383,'Gris'], [140,253,'Azul claro'], [460,253,'Azul claro'], [287,298,'Azul claro'], [312,298,'Azul claro'], [287,322,'Azul claro'], [312,322,'Azul claro'], [140,368,'Azul claro'], [460,368,'Azul claro'], [289,440,'Marrón'], [311,440,'Marrón'], [266,458,'Marrón'], [333,458,'Marrón'], [266,481,'Marrón'], [289,481,'Marrón'], [311,481,'Marrón'], [333,481,'Marrón'], [266,516,'Marrón'], [289,516,'Marrón'], [311,516,'Marrón'], [333,516,'Marrón']],
  tren: [[554,100,'Gris'], [521,160,'Gris'], [494,209,'Gris'], [331,236,'Rojo'], [386,383,'Rojo'], [494,272,'Negro'], [382,299,'Azul claro'], [100,305,'Negro'], [58,311,'Negro'], [139,313,'Negro'], [455,323,'Azul'], [484,325,'Azul'], [524,335,'Azul'], [74,385,'Verde'], [239,412,'Amarillo'], [209,369,'Azul claro'], [269,369,'Azul claro'], [330,450,'Gris'], [380,454,'Gris'], [416,454,'Gris'], [471,454,'Gris'], [527,454,'Gris'], [38,460,'Negro'], [141,460,'Negro'], [188,460,'Negro'], [291,460,'Negro'], [563,470,'Gris'], [370,478,'Negro'], [479,478,'Negro'], [425,498,'Gris']],
  perro: [[281,146,'Canela'], [188,200,'Marrón'], [412,200,'Marrón'], [330,178,'Marrón'], [275,342,'Rojo'], [216,406,'Canela'], [383,406,'Canela'], [446,464,'Canela'], [299,362,'Amarillo'], [299,448,'Melocotón'], [215,544,'Marrón'], [325,544,'Marrón']],
  conejo: [[235,44,'Gris'], [364,44,'Gris'], [249,128,'Rosa'], [350,128,'Rosa'], [299,196,'Gris'], [216,433,'Gris'], [383,433,'Gris'], [262,394,'Gris'], [338,394,'Gris'], [299,396,'Naranja'], [227,539,'Gris'], [362,539,'Gris']],
  ballena: [[547,255,'Azul'], [284,293,'Azul'], [200,335,'Rosa'], [364,392,'Azul'], [259,410,'Azul claro'], [305,403,'Azul claro'], [40,493,'Celeste'], [42,562,'Azul oscuro']],
  abeja: [[239,163,'Azul claro'], [319,189,'Azul claro'], [310,240,'Amarillo'], [265,240,'Negro'], [355,242,'Negro'], [216,378,'Amarillo'], [160,259,'Amarillo'], [410,311,'Amarillo'], [460,320,'Negro'], [470,472,'Rosa'], [443,491,'Rosa'], [493,487,'Rosa'], [89,487,'Rosa'], [64,506,'Rosa'], [112,502,'Rosa'], [470,505,'Rosa'], [497,516,'Rosa'], [89,520,'Rosa'], [445,523,'Rosa'], [117,532,'Rosa'], [474,533,'Rosa'], [65,538,'Rosa'], [94,548,'Rosa']],
  avion: [[500,89,'Amarillo'], [123,221,'Rojo'], [289,232,'Rojo'], [123,284,'Azul claro'], [496,274,'Azul'], [163,283,'Azul'], [277,329,'Rojo'], [389,317,'Azul claro'], [180,320,'Azul claro'], [292,376,'Gris']],
  robot: [[299,50,'Rojo'], [299,142,'Gris'], [190,170,'Rojo'], [410,170,'Rojo'], [289,274,'Gris'], [205,436,'Azul claro'], [139,329,'Gris'], [460,329,'Gris'], [277,340,'Azul'], [254,365,'Rojo'], [299,365,'Amarillo'], [344,365,'Verde'], [254,445,'Amarillo'], [284,445,'Amarillo'], [314,445,'Amarillo'], [344,445,'Amarillo'], [239,509,'Gris'], [350,509,'Gris'], [209,550,'Azul'], [319,550,'Azul']],
  dinosaurio: [[381,245,'Verde'], [375,131,'Naranja'], [339,179,'Naranja'], [309,238,'Naranja'], [266,268,'Naranja'], [417,328,'Verde'], [299,335,'Verde claro'], [239,370,'Verde claro'], [106,396,'Verde'], [200,419,'Verde'], [542,517,'Gris']],
  oso: [[197,86,'Marrón'], [421,104,'Marrón'], [299,138,'Marrón'], [206,113,'Canela'], [394,113,'Canela'], [267,243,'Canela'], [266,322,'Rojo'], [333,322,'Rojo'], [299,322,'Rojo'], [188,383,'Marrón'], [411,383,'Marrón'], [295,482,'Canela'], [299,435,'Rojo'], [205,484,'Marrón'], [365,484,'Marrón'], [220,524,'Canela'], [380,524,'Canela']],
  leon: [[231,104,'Naranja'], [198,181,'Naranja'], [401,181,'Naranja'], [299,211,'Amarillo'], [275,341,'Vainilla'], [317,334,'Vainilla']],
  elefante: [[178,298,'Gris'], [274,256,'Rosa'], [319,400,'Gris'], [379,320,'Rojo'], [117,374,'Gris'], [239,482,'Gris'], [419,482,'Gris']],
  pinguino: [[271,175,'Negro'], [203,307,'Rojo'], [146,409,'Negro'], [453,409,'Negro'], [387,336,'Rojo'], [248,532,'Naranja'], [338,532,'Naranja']],
  rana: [[245,246,'Verde'], [190,280,'Rosa'], [410,280,'Rosa'], [175,361,'Verde'], [285,419,'Verde claro'], [121,451,'Verde'], [479,451,'Verde'], [106,520,'Verde oscuro'], [203,505,'Verde'], [266,504,'Verde'], [333,505,'Verde'], [396,505,'Verde']],
  jirafa: [[89,89,'Amarillo'], [375,150,'Amarillo'], [336,128,'Amarillo'], [362,310,'Amarillo'], [359,269,'Marrón'], [350,349,'Marrón'], [323,390,'Amarillo'], [268,394,'Marrón'], [197,400,'Marrón'], [319,434,'Marrón'], [159,440,'Marrón'], [236,455,'Marrón'], [149,483,'Amarillo'], [344,485,'Amarillo'], [172,487,'Amarillo'], [322,488,'Amarillo'], [194,498,'Amarillo'], [299,499,'Amarillo']],
  unicornio: [[520,110,'Amarillo'], [110,119,'Amarillo'], [377,121,'Rosa'], [375,148,'Amarillo'], [320,162,'Rosa'], [335,291,'Rosa claro'], [196,461,'Morado'], [419,284,'Rosa'], [514,470,'Amarillo']],
  helicoptero: [[299,167,'Gris'], [128,167,'Gris'], [319,167,'Gris'], [207,337,'Rojo'], [217,262,'Azul claro'], [297,252,'Azul claro'], [367,252,'Azul claro'], [471,286,'Rojo'], [157,431,'Gris']],
  faro: [[299,100,'Rojo'], [74,140,'Amarillo'], [525,140,'Amarillo'], [273,135,'Amarillo'], [299,134,'Amarillo'], [326,135,'Amarillo'], [266,191,'Gris'], [291,191,'Gris'], [331,191,'Gris'], [292,236,'Rojo'], [299,296,'Azul'], [280,365,'Rojo'], [298,490,'Gris'], [32,533,'Celeste'], [37,578,'Azul']],
};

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
