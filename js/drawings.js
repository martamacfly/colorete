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
