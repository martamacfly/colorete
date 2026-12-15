import { DRAWINGS, LEVELS, EN_NAMES, GUIDES, getDrawing as getBuiltIn, renderSVG } from './drawings.js';
import { store, photos } from './store.js';
import { loadPhoto, lineArt } from './photo.js';

export const APP_VERSION = '1.10.0';

const SIZE = 1000; // resolución interna del lienzo (px)
const MAX_UNDO = 12;
const LINE_T = 90; // a partir de esta opacidad, un píxel cuenta como línea (frontera del cubo)

// Paletas con nombre. Las de daltonismo usan colores que se distinguen bien
// con cada tipo (basadas en la paleta Okabe-Ito y variaciones de luminosidad).
const PALETTES = {
  normal: {
    name: 'Normal',
    desc: 'Todos los colores',
    colors: [
      ['#e63946', 'Rojo'], ['#ff6b6b', 'Coral'], ['#ff8fab', 'Rosa'], ['#ffc8dd', 'Rosa claro'],
      ['#f77f00', 'Naranja'], ['#fcbf49', 'Dorado'], ['#ffe066', 'Amarillo'], ['#fff3b0', 'Vainilla'],
      ['#6aa51d', 'Verde'], ['#b5e48c', 'Verde claro'], ['#2a9d8f', 'Verde azulado'], ['#1b5e20', 'Verde oscuro'],
      ['#4cc9f0', 'Celeste'], ['#a2d2ff', 'Azul claro'], ['#1982c4', 'Azul'], ['#3a0ca3', 'Azul oscuro'],
      ['#7b2cbf', 'Morado'], ['#c77dff', 'Lila'], ['#8d5524', 'Marrón'], ['#d4a373', 'Canela'],
      ['#f1c27d', 'Melocotón'], ['#ffffff', 'Blanco'], ['#adb5bd', 'Gris'], ['#343a40', 'Negro'],
    ],
  },
  rojoVerde: {
    name: 'Rojo y verde',
    desc: 'Protanopía y deuteranopía (lo más habitual)',
    colors: [
      ['#d55e00', 'Bermellón'], ['#e69f00', 'Naranja'], ['#f0e442', 'Amarillo'], ['#fff3a0', 'Amarillo claro'],
      ['#56b4e9', 'Azul cielo'], ['#a6d8f5', 'Azul claro'], ['#0072b2', 'Azul'], ['#003f6b', 'Azul oscuro'],
      ['#009e73', 'Verde azulado'], ['#9de0c8', 'Menta'], ['#cc79a7', 'Rosa'], ['#f2c1dc', 'Rosa claro'],
      ['#8c510a', 'Marrón'], ['#dfc27d', 'Arena'], ['#ffffff', 'Blanco'], ['#999999', 'Gris'], ['#222222', 'Negro'],
    ],
  },
  azulAmarillo: {
    name: 'Azul y amarillo',
    desc: 'Tritanopía',
    colors: [
      ['#d62728', 'Rojo'], ['#7f1d1d', 'Granate'], ['#ff8fb1', 'Rosa'], ['#ffd1df', 'Rosa claro'],
      ['#c2185b', 'Fucsia'], ['#1b9e9e', 'Turquesa'], ['#9edae5', 'Turquesa claro'], ['#0b4f6c', 'Azul petróleo'],
      ['#8c564b', 'Marrón'], ['#e7cba9', 'Beige'], ['#ffffff', 'Blanco'], ['#bdbdbd', 'Gris claro'],
      ['#6b6b6b', 'Gris oscuro'], ['#222222', 'Negro'],
    ],
  },
};
const ALL_NAMED = Object.values(PALETTES).flatMap((p) => p.colors);

// Nombre de cada color en inglés (para el ajuste «Idioma de las palabras»).
const EN_COLORS = {
  'Rojo': 'Red', 'Coral': 'Coral', 'Rosa': 'Pink', 'Rosa claro': 'Light pink', 'Naranja': 'Orange',
  'Dorado': 'Gold', 'Amarillo': 'Yellow', 'Vainilla': 'Vanilla', 'Verde': 'Green', 'Verde claro': 'Light green',
  'Verde azulado': 'Teal', 'Verde oscuro': 'Dark green', 'Celeste': 'Sky blue', 'Azul claro': 'Light blue',
  'Azul': 'Blue', 'Azul oscuro': 'Dark blue', 'Morado': 'Purple', 'Lila': 'Lilac', 'Marrón': 'Brown',
  'Canela': 'Tan', 'Melocotón': 'Peach', 'Blanco': 'White', 'Gris': 'Grey', 'Negro': 'Black',
  'Bermellón': 'Vermilion', 'Amarillo claro': 'Light yellow', 'Azul cielo': 'Sky blue', 'Menta': 'Mint',
  'Arena': 'Sand', 'Granate': 'Maroon', 'Fucsia': 'Fuchsia', 'Turquesa': 'Turquoise',
  'Turquesa claro': 'Light turquoise', 'Azul petróleo': 'Petrol blue', 'Beige': 'Beige',
  'Gris claro': 'Light grey', 'Gris oscuro': 'Dark grey', 'Verde oliva': 'Olive green',
};

// ---------------------------------------------------------------- mezclas

// Las pinturas del laboratorio y lo que sale al mezclarlas de dos en dos,
// como con pintura de verdad (no como la luz: amarillo y azul hacen verde).
const MIX_PAINTS = [
  ['#e63946', 'Rojo'], ['#ffe066', 'Amarillo'], ['#1982c4', 'Azul'], ['#ffffff', 'Blanco'], ['#343a40', 'Negro'],
];
const MIXES = {
  'Amarillo+Rojo': ['#f77f00', 'Naranja'],
  'Amarillo+Azul': ['#6aa51d', 'Verde'],
  'Azul+Rojo': ['#7b2cbf', 'Morado'],
  'Blanco+Rojo': ['#ff8fab', 'Rosa'],
  'Amarillo+Blanco': ['#fff3a0', 'Amarillo claro'],
  'Azul+Blanco': ['#a2d2ff', 'Azul claro'],
  'Negro+Rojo': ['#7f1d1d', 'Granate'],
  'Amarillo+Negro': ['#6b6b1e', 'Verde oliva'],
  'Azul+Negro': ['#3a0ca3', 'Azul oscuro'],
  'Blanco+Negro': ['#adb5bd', 'Gris'],
};
const mixOf = (a, b) => (a[1] === b[1] ? a : MIXES[[a[1], b[1]].sort().join('+')]);
// Que los colores de las mezclas también tengan nombre al pintar con ellos.
for (const c of Object.values(MIXES)) if (!ALL_NAMED.some(([h]) => h === c[0])) ALL_NAMED.push(c);

// En qué idioma se dicen y se muestran los nombres de dibujos y colores.
const WORD_LANGS = {
  es: { name: 'Español' },
  en: { name: 'Inglés', desc: 'Para aprender palabras en inglés' },
  both: { name: 'Español e inglés', desc: 'Primero en español y luego en inglés' },
};

// ---------------------------------------------------------------- ajustes

const SETTINGS_KEY = 'colorete-settings';
const settings = Object.assign(
  { speak: false, showName: false, palette: 'normal', sayDrawing: true, lang: 'es' },
  JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}')
);
if (!PALETTES[settings.palette]) settings.palette = 'normal';
if (!WORD_LANGS[settings.lang]) settings.lang = 'es';
const saveSettings = () => localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
const COLORS = () => PALETTES[settings.palette].colors;

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

const el = {
  home: $('#home'),
  editor: $('#editor'),
  drawingGrid: $('#drawing-grid'),
  worksGrid: $('#works-grid'),
  worksEmpty: $('#works-empty'),
  title: $('#ed-title'),
  viewport: $('#viewport'),
  stage: $('#stage'),
  color: $('#c-color'),
  lines: $('#c-lines'),
  palette: $('#palette'),
  loading: $('#loading'),
  undo: $('#btn-undo'),
  redo: $('#btn-redo'),
  zoom: $('#btn-zoom'),
  toast: $('#toast'),
  colorName: $('#color-name'),
  nameCard: $('#name-card'),
  nums: $('#c-nums'),
  guided: $('#btn-guided'),
  challenge: $('#challenge'),
  challengeBtn: $('#btn-challenge'),
};

const cctx = el.color.getContext('2d', { willReadFrequently: true });
const lctx = el.lines.getContext('2d', { willReadFrequently: true });
const nctx = el.nums.getContext('2d');
for (const c of [el.color, el.lines, el.nums]) {
  c.width = SIZE;
  c.height = SIZE;
}

const state = {
  drawing: null,
  workId: null,
  tool: 'fill',
  color: COLORS()[0][0],
  size: 24,
  undo: [],
  redo: [],
  dirty: false,
  linesAlpha: null,
  view: { s: 1, tx: 0, ty: 0, side: 0, bx: 0, by: 0 },
  loadToken: 0,
  zones: [], // colorear por números: [{ n, hex, name, x, y, size }]
  guided: false,
};

// ================================================================ dibujos (de serie y fotos)

async function getDrawing(id) {
  const d = getBuiltIn(id);
  if (d) return d;
  const p = await photos.get(id).catch(() => null);
  return p ? { id: p.id, name: p.name, level: 'foto', photo: p } : null;
}

// ================================================================ portada

let levelFilter = 'todos';

function starsFor(level) {
  return '★'.repeat(LEVELS[level].stars);
}

const UPLOAD_ICON = '<svg viewBox="0 0 24 24"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>';
const TRASH_ICON = '<svg viewBox="0 0 24 24"><path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/></svg>';
const photoUrls = [];

async function renderDrawingGrid() {
  const showPhotos = levelFilter === 'todos' || levelFilter === 'foto';
  const list = DRAWINGS.filter((d) => levelFilter === 'todos' || d.level === levelFilter);
  let html = '';
  if (showPhotos) {
    photoUrls.splice(0).forEach((u) => URL.revokeObjectURL(u));
    const mine = await photos.all().catch(() => []);
    html += `
      <button class="card upload" data-upload>
        <div class="thumb"><span class="upload-plus">${UPLOAD_ICON}</span></div>
        <div class="card-info"><span>Subir foto</span><small>Hazla dibujo</small></div>
      </button>`;
    html += mine
      .map((p) => {
        const url = URL.createObjectURL(p.thumb);
        photoUrls.push(url);
        return `
      <div class="card" data-drawing="${p.id}" role="button" tabindex="0">
        <div class="thumb"><img src="${url}" alt=""></div>
        <div class="card-info"><span>${escapeHtml(p.name)}</span><small>Foto</small></div>
        <div class="card-actions"><button class="mini-btn danger" data-act="delete-photo" aria-label="Borrar foto">${TRASH_ICON}</button></div>
      </div>`;
      })
      .join('');
  }
  html += list
    .map(
      (d) => `
      <button class="card" data-drawing="${d.id}">
        <div class="thumb">${renderSVG(d)}${GUIDES[d.id] ? '<span class="num-badge" title="Se puede colorear por números">123</span>' : ''}</div>
        <div class="card-info"><span>${d.name}</span><span class="stars">${starsFor(d.level)}</span></div>
      </button>`
    )
    .join('');
  el.drawingGrid.innerHTML = html;
}

function escapeHtml(t) {
  return String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

const thumbUrls = [];
async function renderWorks() {
  thumbUrls.splice(0).forEach((u) => URL.revokeObjectURL(u));
  const works = await store.all().catch(() => []);
  const photoNames = Object.fromEntries((await photos.all().catch(() => [])).map((p) => [p.id, { name: p.name }]));
  el.worksEmpty.hidden = works.length > 0;
  el.worksGrid.innerHTML = works
    .map((w) => {
      const d = getBuiltIn(w.drawingId) || photoNames[w.drawingId];
      const url = URL.createObjectURL(w.thumb);
      thumbUrls.push(url);
      const date = new Date(w.updated).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
      return `
      <div class="card" data-work="${w.id}" role="button" tabindex="0">
        <div class="thumb"><img src="${url}" alt=""></div>
        <div class="card-info"><span>${d ? escapeHtml(d.name) : 'Dibujo'}</span><small>${date}</small></div>
        <div class="card-actions">
          <button class="mini-btn" data-act="share" aria-label="Descargar"><svg viewBox="0 0 24 24"><path d="M12 3v12M7 10l5 5 5-5M5 20h14"/></svg></button>
          <button class="mini-btn danger" data-act="delete" aria-label="Borrar"><svg viewBox="0 0 24 24"><path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/></svg></button>
        </div>
      </div>`;
    })
    .join('');
}

function setTab(tab) {
  $$('.tab').forEach((t) => t.classList.toggle('is-active', t.dataset.tab === tab));
  $('#view-dibujos').hidden = tab !== 'dibujos';
  $('#view-mis').hidden = tab !== 'mis';
  $('#view-pegatinas').hidden = tab !== 'pegatinas';
  if (tab === 'mis') renderWorks();
  else if (tab === 'pegatinas') renderStickers();
  else renderDrawingGrid();
}

$$('.tab').forEach((t) =>
  t.addEventListener('click', () => {
    location.hash = t.dataset.tab === 'dibujos' ? '#/' : `#/${t.dataset.tab}`;
  })
);

$('#level-chips').addEventListener('click', (e) => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  levelFilter = chip.dataset.level;
  $$('.chip').forEach((c) => c.classList.toggle('is-active', c === chip));
  renderDrawingGrid();
});

el.drawingGrid.addEventListener('click', async (e) => {
  if (e.target.closest('[data-upload]')) {
    $('#photo-input').click();
    return;
  }
  const card = e.target.closest('[data-drawing]');
  if (!card) return;
  const id = card.dataset.drawing;
  if (e.target.closest('[data-act="delete-photo"]')) {
    if (!confirm('¿Borrar esta foto y los dibujos que hayas coloreado con ella?')) return;
    await photos.remove(id);
    const works = await store.all();
    await Promise.all(works.filter((w) => w.drawingId === id).map((w) => store.remove(w.id)));
    renderDrawingGrid();
    return;
  }
  location.hash = `#/pintar/${id}`;
});

el.worksGrid.addEventListener('click', async (e) => {
  const card = e.target.closest('[data-work]');
  if (!card) return;
  const id = card.dataset.work;
  const act = e.target.closest('[data-act]')?.dataset.act;
  if (act === 'delete') {
    if (confirm('¿Borrar este dibujo? No se puede deshacer.')) {
      await store.remove(id);
      renderWorks();
    }
  } else if (act === 'share') {
    const w = await store.get(id);
    const d = await getDrawing(w.drawingId);
    if (!d) return toast('Falta la foto de este dibujo');
    const colorImg = await blobToImage(w.color);
    const lines = await linesCanvasFor(d);
    exportImage(composite(colorImg, lines, SIZE), d.name);
  } else {
    location.hash = `#/obra/${id}`;
  }
});

// ================================================================ navegación

async function route() {
  const hash = location.hash || '#/';
  const [, section, id] = hash.split('/');

  if (section === 'pintar' || section === 'obra') {
    if (section === 'obra' && id === state.workId && !el.editor.hidden) return;
    showEditor();
    if (section === 'pintar') await openDrawing((await getDrawing(id)) || DRAWINGS[0]);
    else await openWork(id);
    return;
  }

  if (!el.editor.hidden) await leaveEditor();
  el.editor.hidden = true;
  el.home.hidden = false;
  setTab(section === 'mis' || section === 'pegatinas' ? section : 'dibujos');
}

window.addEventListener('hashchange', route);

function showEditor() {
  el.home.hidden = true;
  el.editor.hidden = false;
  requestAnimationFrame(layoutStage);
}

async function leaveEditor() {
  el.nameCard.hidden = true;
  stopChallenge();
  if (state.dirty) await save(true);
  state.drawing = null;
  state.workId = null;
}

$('#btn-back').addEventListener('click', () => {
  location.hash = state.workId ? '#/mis' : '#/';
});

// ================================================================ cargar dibujo

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function blobToImage(blob) {
  const url = URL.createObjectURL(blob);
  return loadImage(url).finally(() => setTimeout(() => URL.revokeObjectURL(url), 1000));
}

/** Pinta el SVG en un lienzo y convierte el blanco en transparente: solo queda la tinta. */
async function linesCanvasFor(drawing) {
  const img = drawing.photo
    ? await blobToImage(drawing.photo.lines)
    : await loadImage('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(renderSVG(drawing, SIZE)));
  const c = document.createElement('canvas');
  c.width = c.height = SIZE;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, SIZE, SIZE);
  const data = ctx.getImageData(0, 0, SIZE, SIZE);
  const d = data.data;
  const alpha = new Uint8Array(SIZE * SIZE);
  for (let i = 0, p = 0; p < alpha.length; i += 4, p++) {
    const lum = (d[i] * 0.299 + d[i + 1] * 0.587 + d[i + 2] * 0.114) / 255;
    const a = Math.round(d[i + 3] * (1 - lum));
    d[i] = 34;
    d[i + 1] = 30;
    d[i + 2] = 40;
    d[i + 3] = a;
    alpha[p] = a;
  }
  ctx.putImageData(data, 0, 0);
  c.alpha = alpha;
  return c;
}

async function prepare(drawing) {
  const token = ++state.loadToken;
  el.loading.hidden = false;
  state.drawing = drawing;
  state.undo = [];
  state.redo = [];
  state.dirty = false;
  el.title.textContent = drawing.name;
  el.guided.hidden = true; // hasta que estén las zonas
  resetView();
  cctx.clearRect(0, 0, SIZE, SIZE);
  lctx.clearRect(0, 0, SIZE, SIZE);
  const lines = await linesCanvasFor(drawing);
  if (token !== state.loadToken) return false;
  lctx.drawImage(lines, 0, 0);
  state.linesAlpha = lines.alpha;
  state.zones = buildZones(drawing);
  el.guided.hidden = !state.zones.length;
  setGuided(false);
  updateHistoryButtons();
  return true;
}

async function openDrawing(drawing) {
  state.workId = null;
  if (!(await prepare(drawing))) return;
  el.loading.hidden = true;
  introduceDrawing(drawing);
}

// ================================================================ tarjeta con el nombre del dibujo

let nameCardTimer = null;

function drawingWords(drawing) {
  return words(drawing.name, drawing.photo ? null : EN_NAMES[drawing.id]);
}

/** Al abrir un dibujo: su nombre en grande (y en voz alta) para unir palabra, sonido e imagen. */
function introduceDrawing(drawing) {
  const list = drawingWords(drawing);
  el.nameCard.querySelector('.nc-words').innerHTML = uniqueTexts(list)
    .map((t) => `<span lang="${t.lang}">${escapeHtml(t.text)}</span>`)
    .join('');
  el.nameCard.hidden = false;
  el.nameCard.classList.remove('is-leaving');
  if (settings.sayDrawing) speak(list);
  clearTimeout(nameCardTimer);
  nameCardTimer = setTimeout(hideNameCard, 3200);
}

function hideNameCard() {
  clearTimeout(nameCardTimer);
  if (el.nameCard.hidden) return;
  el.nameCard.classList.add('is-leaving');
  nameCardTimer = setTimeout(() => (el.nameCard.hidden = true), 300);
}

el.nameCard.addEventListener('click', hideNameCard);

// Tocar el título vuelve a decir el nombre del dibujo.
el.title.addEventListener('click', () => {
  if (state.drawing) speak(drawingWords(state.drawing));
});

async function openWork(id) {
  const w = await store.get(id).catch(() => null);
  if (!w) {
    toast('No he encontrado ese dibujo');
    location.hash = '#/mis';
    return;
  }
  const drawing = await getDrawing(w.drawingId);
  if (!drawing) {
    toast('Falta la foto de este dibujo');
    location.hash = '#/mis';
    return;
  }
  if (!(await prepare(drawing))) return;
  state.workId = w.id;
  const img = await blobToImage(w.color);
  cctx.drawImage(img, 0, 0, SIZE, SIZE);
  el.loading.hidden = true;
}

// ================================================================ vista (zoom y desplazamiento)

function layoutStage() {
  const r = el.viewport.getBoundingClientRect();
  if (!r.width) return;
  const side = Math.floor(Math.min(r.width, r.height) - 16);
  const v = state.view;
  v.side = side;
  v.bx = (r.width - side) / 2;
  v.by = (r.height - side) / 2;
  el.stage.style.width = side + 'px';
  el.stage.style.height = side + 'px';
  applyView();
}

function resetView() {
  Object.assign(state.view, { s: 1, tx: 0, ty: 0 });
  applyView();
}

function applyView() {
  const v = state.view;
  if (v.s <= 1.001) {
    v.s = 1;
    v.tx = 0;
    v.ty = 0;
  } else {
    const r = el.viewport.getBoundingClientRect();
    const scaled = v.side * v.s;
    const margin = 80;
    // Que el dibujo no se escape del todo de la pantalla
    v.tx = clamp(v.tx, margin - v.bx - scaled, r.width - margin - v.bx);
    v.ty = clamp(v.ty, margin - v.by - scaled, r.height - margin - v.by);
  }
  el.stage.style.transform = `translate(${v.bx + v.tx}px, ${v.by + v.ty}px) scale(${v.s})`;
  el.zoom.hidden = v.s === 1;
}

const clamp = (x, a, b) => Math.min(Math.max(x, Math.min(a, b)), Math.max(a, b));

function zoomAt(mx, my, newS, base = { ...state.view }) {
  const v = state.view;
  const s = clamp(newS, 1, 6);
  // punto del dibujo (sin escalar) que está bajo (mx, my) en la vista base
  const px = (mx - base.bx - base.tx) / base.s;
  const py = (my - base.by - base.ty) / base.s;
  v.s = s;
  v.tx = mx - v.bx - px * s;
  v.ty = my - v.by - py * s;
  applyView();
}

window.addEventListener('resize', () => {
  if (!el.editor.hidden) layoutStage();
});

el.zoom.addEventListener('click', resetView);

el.viewport.addEventListener(
  'wheel',
  (e) => {
    e.preventDefault();
    const r = el.viewport.getBoundingClientRect();
    zoomAt(e.clientX - r.left, e.clientY - r.top, state.view.s * Math.exp(-e.deltaY * 0.002));
  },
  { passive: false }
);

// ================================================================ gestos y pintura

const pointers = new Map();
let mode = 'none'; // none | tap | draw | pan | gesture
let start = null;
let gesture = null;
let last = null;

function toCanvas(clientX, clientY) {
  const r = el.color.getBoundingClientRect();
  return {
    x: ((clientX - r.left) / r.width) * SIZE,
    y: ((clientY - r.top) / r.height) * SIZE,
  };
}

function vpPoint(clientX, clientY) {
  const r = el.viewport.getBoundingClientRect();
  return { x: clientX - r.left, y: clientY - r.top };
}

function gestureInfo() {
  const [a, b] = [...pointers.values()];
  const pa = vpPoint(a.x, a.y);
  const pb = vpPoint(b.x, b.y);
  return {
    mx: (pa.x + pb.x) / 2,
    my: (pa.y + pb.y) / 2,
    dist: Math.hypot(pa.x - pb.x, pa.y - pb.y) || 1,
  };
}

el.viewport.addEventListener('pointerdown', (e) => {
  if (!state.linesAlpha || !el.loading.hidden) return;
  el.viewport.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

  if (pointers.size === 1) {
    start = { x: e.clientX, y: e.clientY };
    if (state.tool === 'fill') {
      mode = 'tap';
    } else {
      mode = 'draw';
      pushUndo();
      last = toCanvas(e.clientX, e.clientY);
      strokeTo(last, true);
    }
  } else if (pointers.size === 2) {
    if (mode === 'draw') cancelStroke();
    mode = 'gesture';
    gesture = { ...gestureInfo(), base: { ...state.view } };
  }
});

el.viewport.addEventListener('pointermove', (e) => {
  if (!pointers.has(e.pointerId)) return;
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

  if (mode === 'draw') {
    const events = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
    for (const ev of events.length ? events : [e]) strokeTo(toCanvas(ev.clientX, ev.clientY));
  } else if (mode === 'tap') {
    if (Math.hypot(e.clientX - start.x, e.clientY - start.y) > 12) {
      mode = state.view.s > 1 ? 'pan' : 'none';
      gesture = { x: e.clientX, y: e.clientY, tx: state.view.tx, ty: state.view.ty };
    }
  } else if (mode === 'pan') {
    state.view.tx = gesture.tx + (e.clientX - gesture.x);
    state.view.ty = gesture.ty + (e.clientY - gesture.y);
    applyView();
  } else if (mode === 'gesture' && pointers.size >= 2) {
    const g = gestureInfo();
    const base = gesture.base;
    zoomAt(gesture.mx, gesture.my, base.s * (g.dist / gesture.dist), base);
    state.view.tx += g.mx - gesture.mx;
    state.view.ty += g.my - gesture.my;
    applyView();
  }
});

function endPointer(e) {
  if (!pointers.has(e.pointerId)) return;
  pointers.delete(e.pointerId);
  if (mode === 'tap' && e.type === 'pointerup') {
    const p = toCanvas(e.clientX, e.clientY);
    if (p.x >= 0 && p.y >= 0 && p.x < SIZE && p.y < SIZE) fillAt(p.x, p.y);
  }
  if (mode === 'draw') {
    state.redo = [];
    if (state.tool === 'brush') onPainted();
  }
  if (pointers.size === 0) {
    mode = 'none';
    updateHistoryButtons();
  } else if (mode !== 'gesture') {
    mode = 'none';
  }
}
// Círculo que muestra dónde y con qué tamaño va a pintar el pincel (ratón o lápiz).
const brushCursor = $('#brush-cursor');
let cursorPos = null;

function updateBrushCursor() {
  const active = state.tool !== 'fill' && cursorPos && el.loading.hidden && mode !== 'gesture' && mode !== 'pan';
  el.viewport.classList.toggle('no-cursor', state.tool !== 'fill');
  brushCursor.hidden = !active;
  if (!active) return;
  // Tamaño en pantalla = grosor en el lienzo × (lado del lienzo en pantalla / resolución interna).
  // No cambia con el zoom porque el grosor del pincel ya se divide por el zoom.
  const d = Math.max(6, (state.size * state.view.side) / SIZE);
  brushCursor.style.width = brushCursor.style.height = d + 'px';
  brushCursor.style.transform = `translate(${cursorPos.x - d / 2}px, ${cursorPos.y - d / 2}px)`;
  brushCursor.classList.toggle('eraser', state.tool === 'eraser');
}

el.viewport.addEventListener('pointermove', (e) => {
  if (e.pointerType === 'touch') return; // con el dedo no hay puntero que mostrar
  cursorPos = vpPoint(e.clientX, e.clientY);
  updateBrushCursor();
});
el.viewport.addEventListener('pointerleave', () => {
  cursorPos = null;
  updateBrushCursor();
});
el.viewport.addEventListener('pointerdown', (e) => {
  if (e.pointerType === 'touch') {
    cursorPos = null;
    updateBrushCursor();
  }
});

el.viewport.addEventListener('pointerup', endPointer);
el.viewport.addEventListener('pointercancel', endPointer);

function strokeTo(p, first = false) {
  const width = state.size / state.view.s;
  cctx.save();
  cctx.globalCompositeOperation = state.tool === 'eraser' ? 'destination-out' : 'source-over';
  cctx.strokeStyle = state.color;
  cctx.fillStyle = state.color;
  cctx.lineCap = 'round';
  cctx.lineJoin = 'round';
  cctx.lineWidth = width;
  if (first) {
    cctx.beginPath();
    cctx.arc(p.x, p.y, width / 2, 0, Math.PI * 2);
    cctx.fill();
  } else {
    cctx.beginPath();
    cctx.moveTo(last.x, last.y);
    cctx.lineTo(p.x, p.y);
    cctx.stroke();
  }
  cctx.restore();
  last = p;
  state.dirty = true;
}

function cancelStroke() {
  const snap = state.undo.pop();
  if (snap) cctx.putImageData(snap, 0, 0);
}

// ---------------------------------------------------------------- cubo de pintura

function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/** El hueco (sin línea) más cercano a un punto, o null si está todo tapado. */
function nearestFree(fx, fy, maxR = 10) {
  const W = SIZE;
  const la = state.linesAlpha;
  let x = fx | 0;
  let y = fy | 0;

  // Si se ha tocado justo una línea, busca el hueco más cercano.
  if (la[y * W + x] >= LINE_T) {
    let found = false;
    for (let r = 1; r <= maxR && !found; r++) {
      for (let dy = -r; dy <= r && !found; dy++) {
        for (let dx = -r; dx <= r && !found; dx++) {
          const nx = x + dx;
          const ny = y + dy;
          if (nx >= 0 && ny >= 0 && nx < W && ny < W && la[ny * W + nx] < LINE_T) {
            x = nx;
            y = ny;
            found = true;
          }
        }
      }
    }
    if (!found) return null;
  }
  return { x, y };
}

/** La zona cerrada que contiene (x, y): una máscara con 1 dentro y su rectángulo. */
function floodRegion(x, y) {
  const W = SIZE;
  const la = state.linesAlpha;
  const region = new Uint8Array(W * W);
  const free = (i) => la[i] < LINE_T && !region[i];
  let minX = x, maxX = x, minY = y, maxY = y;
  const stack = [x, y];

  while (stack.length) {
    const sy = stack.pop();
    let sx = stack.pop();
    let i = sy * W + sx;
    if (!free(i)) continue;
    while (sx > 0 && free(i - 1)) { sx--; i--; }
    let up = false;
    let down = false;
    while (sx < W && free(i)) {
      region[i] = 1;
      if (sx < minX) minX = sx;
      if (sx > maxX) maxX = sx;
      if (sy > 0) {
        const f = free(i - W);
        if (f && !up) { stack.push(sx, sy - 1); up = true; } else if (!f) up = false;
      }
      if (sy < W - 1) {
        const f = free(i + W);
        if (f && !down) { stack.push(sx, sy + 1); down = true; } else if (!f) down = false;
      }
      sx++;
      i++;
    }
    if (sy < minY) minY = sy;
    if (sy > maxY) maxY = sy;
  }
  return { region, minX, maxX, minY, maxY };
}

function fillAt(fx, fy) {
  const W = SIZE;
  const la = state.linesAlpha;
  const start = nearestFree(fx, fy);
  if (!start) return;
  const { x, y } = start;
  const flood = floodRegion(x, y);
  const { region } = flood;
  let { minX, maxX, minY, maxY } = flood;

  // Por números: cada zona numerada solo admite su color.
  if (state.guided) {
    const zone = state.zones.find((z) => region[z.y * W + z.x]);
    if (zone && zone.hex !== state.color) return wrongZone(zone);
  }

  // Extiende el color 2 píxeles bajo la línea para que no quede un borde blanco.
  for (let pass = 1; pass <= 2; pass++) {
    minX = Math.max(0, minX - 1); maxX = Math.min(W - 1, maxX + 1);
    minY = Math.max(0, minY - 1); maxY = Math.min(W - 1, maxY + 1);
    for (let yy = minY; yy <= maxY; yy++) {
      for (let xx = minX; xx <= maxX; xx++) {
        const i = yy * W + xx;
        if (region[i] || la[i] < 8) continue;
        const n = (j) => region[j] > 0 && region[j] <= pass;
        if ((xx > 0 && n(i - 1)) || (xx < W - 1 && n(i + 1)) || (yy > 0 && n(i - W)) || (yy < W - 1 && n(i + W))) {
          region[i] = pass + 1;
        }
      }
    }
  }

  // Volver a pintar una zona del mismo color no cuenta como otra cosa para los retos.
  const seed = cctx.getImageData(x, y, 1, 1).data;
  const [sr, sg, sb] = hexToRgb(state.color);
  const repaint = seed[3] > 200 && seed[0] === sr && seed[1] === sg && seed[2] === sb;

  pushUndo();
  state.redo = [];
  const w = maxX - minX + 1;
  const h = maxY - minY + 1;
  const img = cctx.getImageData(minX, minY, w, h);
  const d = img.data;
  const [r, g, b] = hexToRgb(state.color);
  for (let yy = 0; yy < h; yy++) {
    const row = (yy + minY) * W + minX;
    for (let xx = 0; xx < w; xx++) {
      if (region[row + xx]) {
        const k = (yy * w + xx) * 4;
        d[k] = r;
        d[k + 1] = g;
        d[k + 2] = b;
        d[k + 3] = 255;
      }
    }
  }
  cctx.putImageData(img, minX, minY);
  state.dirty = true;
  updateHistoryButtons();
  if (!repaint) onPainted();
}

// ---------------------------------------------------------------- deshacer

function snapshot() {
  return cctx.getImageData(0, 0, SIZE, SIZE);
}

function pushUndo() {
  state.undo.push(snapshot());
  if (state.undo.length > MAX_UNDO) state.undo.shift();
}

function updateHistoryButtons() {
  el.undo.disabled = state.undo.length === 0;
  el.redo.disabled = state.redo.length === 0;
  renderNumbers();
}

el.undo.addEventListener('click', () => {
  if (!state.undo.length) return;
  state.redo.push(snapshot());
  cctx.putImageData(state.undo.pop(), 0, 0);
  state.dirty = true;
  updateHistoryButtons();
});

el.redo.addEventListener('click', () => {
  if (!state.redo.length) return;
  state.undo.push(snapshot());
  cctx.putImageData(state.redo.pop(), 0, 0);
  state.dirty = true;
  updateHistoryButtons();
});

$('#btn-clear').addEventListener('click', () => {
  if (!confirm('¿Borrar todos los colores de este dibujo?')) return;
  pushUndo();
  state.redo = [];
  cctx.clearRect(0, 0, SIZE, SIZE);
  state.dirty = true;
  updateHistoryButtons();
});

// ================================================================ herramientas y colores

$('#tools').addEventListener('click', (e) => {
  const tool = e.target.closest('[data-tool]');
  const size = e.target.closest('[data-size]');
  if (tool) {
    state.tool = tool.dataset.tool;
    $$('.tool').forEach((t) => t.classList.toggle('is-active', t === tool));
    $('#sizes').style.visibility = state.tool === 'fill' ? 'hidden' : 'visible';
    updateBrushCursor();
  }
  if (size) {
    state.size = +size.dataset.size;
    updateBrushCursor();
    $$('.size').forEach((s) => s.classList.toggle('is-active', s === size));
  }
});
$('#sizes').style.visibility = 'hidden';

const FLASK_ICON = '<svg viewBox="0 0 24 24"><path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 006 21h12a1.7 1.7 0 001.5-2.5L14 9V3"/><path d="M7 15h10"/></svg>';

function renderPalette() {
  if (state.guided) {
    el.palette.innerHTML = legend()
      .map(
        (z) => `<button class="swatch num" data-color="${z.hex}" data-num="${z.n}" style="--c:${z.hex}" aria-label="${z.n}: ${escapeHtml(colorNameOf(z.hex))}" title="${escapeHtml(colorNameOf(z.hex))}"><b>${z.n}</b></button>`
      )
      .join('');
    selectColor(state.color, { quiet: true });
    return;
  }
  el.palette.innerHTML =
    COLORS()
      .map(([c, n]) => `<button class="swatch" data-color="${c}" style="--c:${c}" aria-label="${n}" title="${n}"></button>`)
      .join('') +
    `<label class="swatch custom" aria-label="Elegir otro color" title="Otro color"><input type="color" id="custom-color" value="#00b4d8"></label>` +
    `<button class="swatch mix" data-open-mix aria-label="Mezclar colores" title="Mezclar colores">${FLASK_ICON}</button>`;
  selectColor(state.color, { quiet: true });
}

function nearestName(hex) {
  const [r, g, b] = hexToRgb(hex);
  let best = null;
  let bd = Infinity;
  for (const [c, n] of ALL_NAMED) {
    const [r2, g2, b2] = hexToRgb(c);
    // distancia ponderada (más parecida a cómo vemos)
    const d = 2 * (r - r2) ** 2 + 4 * (g - g2) ** 2 + 3 * (b - b2) ** 2;
    if (d < bd) {
      bd = d;
      best = n;
    }
  }
  return best;
}

/** Una palabra en español y su traducción, según el idioma elegido: [{ text, lang }]. */
function words(es, en) {
  if (!en || settings.lang === 'es') return [{ text: es, lang: 'es' }];
  if (settings.lang === 'en') return [{ text: en, lang: 'en' }];
  return [{ text: es, lang: 'es' }, { text: en, lang: 'en' }];
}

// Para mostrar: si se escribe igual en los dos idiomas (Robot), solo una vez. Para decir, las dos.
const uniqueTexts = (list) => list.filter((t, i) => list.findIndex((o) => o.text === t.text) === i);
const wordsText = (list) => uniqueTexts(list).map((t) => t.text).join(' · ');

function colorWords(hex) {
  const named = ALL_NAMED.find(([c]) => c.toLowerCase() === hex.toLowerCase());
  if (named) return words(named[1], EN_COLORS[named[1]]);
  const near = nearestName(hex);
  return words(`parecido a ${near.toLowerCase()}`, EN_COLORS[near] && `like ${EN_COLORS[near].toLowerCase()}`);
}

const colorNameOf = (hex) => wordsText(colorWords(hex));

const VOICE_LANG = { es: 'es-ES', en: 'en-GB' };

function voiceFor(lang) {
  const voices = speechSynthesis.getVoices().filter((v) => v.lang && v.lang.toLowerCase().startsWith(lang));
  // Mejor la variante de España / Reino Unido si la hay.
  return voices.find((v) => v.lang.replace('_', '-').toLowerCase() === VOICE_LANG[lang].toLowerCase()) || voices[0];
}

/** Dice un texto en español, o una lista [{ text, lang }] seguida (p. ej. «Rojo… Red»).
 *  Con queue, espera a que acabe lo que se esté diciendo en vez de cortarlo. */
function speak(what, { queue = false } = {}) {
  if (!('speechSynthesis' in window)) return;
  if (!queue) speechSynthesis.cancel();
  const list = typeof what === 'string' ? [{ text: what, lang: 'es' }] : what;
  for (const { text, lang } of list) {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = VOICE_LANG[lang];
    const voice = voiceFor(lang);
    if (voice) u.voice = voice;
    u.rate = lang === 'en' ? 0.85 : 0.95; // el inglés, un poco más despacio para poder repetirlo
    speechSynthesis.speak(u);
  }
}

function selectColor(c, { quiet = false } = {}) {
  state.color = c;
  $$('.swatch').forEach((s) => s.classList.toggle('is-active', s.dataset.color === c));
  document.documentElement.style.setProperty('--current', c);
  const list = colorWords(c);
  el.colorName.querySelector('span').textContent = wordsText(list);
  el.colorName.hidden = !settings.showName;
  if (!quiet && settings.speak) speak(list);
  if (!quiet && state.tool === 'eraser') {
    $$('.tool').forEach((t) => t.classList.toggle('is-active', t.dataset.tool === 'brush'));
    state.tool = 'brush';
    $('#sizes').style.visibility = 'visible';
  }
}

el.palette.addEventListener('click', (e) => {
  if (e.target.closest('[data-open-mix]')) return openMix();
  const sw = e.target.closest('[data-color]');
  if (sw) selectColor(sw.dataset.color);
});
el.palette.addEventListener('change', (e) => {
  if (e.target.id === 'custom-color') {
    selectColor(e.target.value);
    e.target.parentElement.classList.add('is-active');
    e.target.parentElement.style.background = e.target.value;
  }
});

// ================================================================ ajustes

const settingsDialog = $('#settings-dialog');

function renderSettings() {
  $('#set-speak').checked = settings.speak;
  $('#set-showname').checked = settings.showName;
  $('#set-saydrawing').checked = settings.sayDrawing;
  $('#set-lang').innerHTML = Object.entries(WORD_LANGS)
    .map(
      ([key, l]) => `
      <button class="pal-opt${key === settings.lang ? ' is-active' : ''}" data-lang="${key}">
        <span>${l.name}${l.desc ? ` <small>· ${l.desc}</small>` : ''}</span>
      </button>`
    )
    .join('');
  $('#app-version').textContent = APP_VERSION;
  $('#set-palette').innerHTML = Object.entries(PALETTES)
    .map(
      ([key, p]) => `
      <button class="pal-opt${key === settings.palette ? ' is-active' : ''}" data-palette="${key}">
        <span>${p.name} <small>· ${p.desc}</small></span>
        <span class="pal-strip">${p.colors.map(([c]) => `<i style="--c:${c}"></i>`).join('')}</span>
      </button>`
    )
    .join('');
}

$$('[data-open-settings]').forEach((b) =>
  b.addEventListener('click', () => {
    renderSettings();
    settingsDialog.showModal();
  })
);
$('#settings-close').addEventListener('click', () => settingsDialog.close());
settingsDialog.addEventListener('click', (e) => {
  if (e.target === settingsDialog) settingsDialog.close();
});

$('#set-speak').addEventListener('change', (e) => {
  settings.speak = e.target.checked;
  saveSettings();
  if (settings.speak) speak(colorWords(state.color));
});
$('#set-showname').addEventListener('change', (e) => {
  settings.showName = e.target.checked;
  saveSettings();
  el.colorName.hidden = !settings.showName;
});
$('#set-saydrawing').addEventListener('change', (e) => {
  settings.sayDrawing = e.target.checked;
  saveSettings();
});
$('#set-lang').addEventListener('click', (e) => {
  const opt = e.target.closest('[data-lang]');
  if (!opt) return;
  settings.lang = opt.dataset.lang;
  saveSettings();
  renderSettings();
  selectColor(state.color, { quiet: true });
  // Un ejemplo para oír cómo suena.
  speak(state.drawing ? drawingWords(state.drawing) : colorWords(state.color));
});
$('#set-palette').addEventListener('click', (e) => {
  const opt = e.target.closest('[data-palette]');
  if (!opt) return;
  settings.palette = opt.dataset.palette;
  // Con una paleta para daltonismo, el nombre del color ayuda mucho: se activa solo.
  if (settings.palette !== 'normal') settings.showName = true;
  saveSettings();
  if (!state.guided) state.color = COLORS()[0][0];
  renderPalette();
  renderSettings();
});

// ================================================================ colorear por números

const hexOfName = (name) => (PALETTES.normal.colors.find(([, n]) => n === name) || ALL_NAMED.find(([, n]) => n === name))[0];

/** Las zonas numeradas del dibujo: el número sale del orden en que aparece cada color. */
function buildZones(drawing) {
  const guide = !drawing.photo && GUIDES[drawing.id];
  if (!guide) return [];
  const order = [];
  const zones = [];
  for (const [gx, gy, name] of guide) {
    const p = nearestFree((gx * SIZE) / 600, (gy * SIZE) / 600, 30);
    if (!p) continue;
    if (!order.includes(name)) order.push(name);
    zones.push({ n: order.indexOf(name) + 1, hex: hexOfName(name), name, ...labelSpot(p) });
  }
  return zones;
}

/** Dónde va el número: en el centro de la zona si cabe bien allí; si no, en el punto marcado. */
function labelSpot(p) {
  const { region, minX, maxX, minY, maxY } = floodRegion(p.x, p.y);
  let sx = 0, sy = 0, n = 0;
  for (let y = minY; y <= maxY; y++) {
    for (let x = minX; x <= maxX; x++) {
      if (region[y * SIZE + x]) { sx += x; sy += y; n++; }
    }
  }
  const room = roomAround(p.x, p.y);
  const cx = Math.round(sx / n);
  const cy = Math.round(sy / n);
  if (region[cy * SIZE + cx]) {
    const cRoom = roomAround(cx, cy);
    if (cRoom >= room * 0.7) return { x: cx, y: cy, size: cRoom };
  }
  return { x: p.x, y: p.y, size: room };
}

/** Lo lejos que está la línea más cercana: sirve para que el número quepa en su zona. */
function roomAround(x, y) {
  const la = state.linesAlpha;
  for (let r = 2; r < 70; r += 2) {
    for (let a = 0; a < 16; a++) {
      const nx = Math.round(x + r * Math.cos((a * Math.PI) / 8));
      const ny = Math.round(y + r * Math.sin((a * Math.PI) / 8));
      if (nx < 0 || ny < 0 || nx >= SIZE || ny >= SIZE || la[ny * SIZE + nx] >= LINE_T) return r;
    }
  }
  return 70;
}

const legend = () => {
  const seen = new Map();
  for (const z of state.zones) if (!seen.has(z.n)) seen.set(z.n, z);
  return [...seen.values()];
};

function zoneDone(z) {
  const d = cctx.getImageData(z.x, z.y, 1, 1).data;
  const [r, g, b] = hexToRgb(z.hex);
  return d[3] > 200 && Math.abs(d[0] - r) < 8 && Math.abs(d[1] - g) < 8 && Math.abs(d[2] - b) < 8;
}

let wasComplete = false;

function renderNumbers() {
  nctx.clearRect(0, 0, SIZE, SIZE);
  if (!state.guided) return;
  let left = 0;
  nctx.textAlign = 'center';
  nctx.textBaseline = 'middle';
  nctx.lineJoin = 'round';
  for (const z of state.zones) {
    if (zoneDone(z)) continue;
    left++;
    const fs = Math.max(22, Math.min(56, z.size * 1.3));
    nctx.font = `900 ${fs}px ui-rounded, "Nunito", "Segoe UI", system-ui, sans-serif`;
    nctx.lineWidth = fs / 5;
    nctx.strokeStyle = '#fff';
    nctx.strokeText(z.n, z.x, z.y);
    nctx.fillStyle = '#5a5363';
    nctx.fillText(z.n, z.x, z.y);
  }
  // Los colores de la leyenda ya terminados llevan un ✓.
  for (const z of legend()) {
    const sw = el.palette.querySelector(`[data-num="${z.n}"]`);
    if (sw) sw.classList.toggle('is-done', state.zones.every((o) => o.n !== z.n || zoneDone(o)));
  }
  const complete = left === 0;
  if (complete && !wasComplete) {
    toast('¡Muy bien! Has terminado el dibujo');
    speak(words('¡Muy bien! Lo has conseguido', 'Well done!'));
    record((st) => {
      if (!st.guided.includes(state.drawing.id)) st.guided.push(state.drawing.id);
    });
  }
  wasComplete = complete;
}

function setGuided(on) {
  state.guided = on && state.zones.length > 0;
  el.guided.classList.toggle('is-active', state.guided);
  el.guided.setAttribute('aria-pressed', state.guided);
  wasComplete = state.guided && state.zones.every(zoneDone);
  if (state.guided) {
    state.color = legend()[0].hex;
    renderPalette();
    // Con el cubo es donde se nota el número.
    $$('.tool').forEach((t) => t.classList.toggle('is-active', t.dataset.tool === 'fill'));
    state.tool = 'fill';
    $('#sizes').style.visibility = 'hidden';
  } else {
    if (!COLORS().some(([c]) => c === state.color)) state.color = COLORS()[0][0];
    renderPalette();
  }
  renderNumbers();
}

el.guided.addEventListener('click', () => {
  setGuided(!state.guided);
  if (state.guided) speak(words('Pinta cada número con su color', 'Paint each number with its colour'));
});

function wrongZone(zone) {
  const sw = el.palette.querySelector(`[data-num="${zone.n}"]`);
  if (sw) {
    sw.classList.remove('is-hint');
    void sw.offsetWidth;
    sw.classList.add('is-hint');
  }
  const en = EN_COLORS[zone.name];
  speak(words(`Aquí va el ${zone.n}: ${zone.name.toLowerCase()}`, `Here goes number ${zone.n}: ${en.toLowerCase()}`));
}

// ================================================================ retos con la voz

// «¿Puedes pintar 2 cosas de color azul?»: practica los colores y a contar.
const NUM_WORDS = [null, ['una', 'one'], ['dos', 'two'], ['tres', 'three']];
const COUNT_WORDS = [null, ['Uno', 'One'], ['Dos', 'Two'], ['Tres', 'Three']];
let challenge = null; // { hex, name, goal, count }

/** El nombre de un color de la paleta en los dos idiomas, sin el «parecido a». */
function plainName(hex) {
  const named = ALL_NAMED.find(([c]) => c.toLowerCase() === hex.toLowerCase());
  return named ? named[1] : null;
}

function challengeWords(c) {
  const es = plainName(c.hex).toLowerCase();
  const en = (EN_COLORS[plainName(c.hex)] || '').toLowerCase();
  if (c.goal === 1) return words(`¿Puedes pintar algo de color ${es}?`, en && `Can you paint something ${en}?`);
  const [nEs, nEn] = NUM_WORDS[c.goal];
  return words(`¿Puedes pintar ${nEs === 'una' ? 'una cosa' : nEs + ' cosas'} de color ${es}?`, en && `Can you paint ${nEn} things ${en}?`);
}

function newChallenge() {
  // Los colores que se ven ahora en la paleta (también la leyenda de «por números»), menos el blanco.
  const options = [...el.palette.querySelectorAll('[data-color]')]
    .map((b) => b.dataset.color)
    .filter((h) => h.toLowerCase() !== '#ffffff' && plainName(h) && (!challenge || h !== challenge.hex));
  if (!options.length) return;
  const hex = options[Math.floor(Math.random() * options.length)];
  challenge = { hex, goal: 1 + Math.floor(Math.random() * 3), count: 0 };
  renderChallenge();
  speak(challengeWords(challenge));
}

function renderChallenge() {
  el.challengeBtn.classList.toggle('is-active', !!challenge);
  el.challenge.hidden = !challenge;
  if (!challenge) return;
  const done = challenge.count >= challenge.goal;
  const name = wordsText(words(plainName(challenge.hex), EN_COLORS[plainName(challenge.hex)]));
  el.challenge.style.setProperty('--c', challenge.hex);
  el.challenge.classList.toggle('is-done', done);
  // Lo escrito es corto (color y circulitos por rellenar); la frase entera la dice la voz.
  el.challenge.setAttribute('aria-label', done ? 'Reto conseguido. Toca para otro' : wordsText(challengeWords(challenge)));
  el.challenge.innerHTML = done
    ? `<span class="ch-text">¡Reto conseguido! <small>Toca para otro</small></span>`
    : `<i class="ch-dot"></i><span class="ch-text">${escapeHtml(name)}</span>` +
      `<span class="ch-steps">${Array.from({ length: challenge.goal }, (_, i) => `<b class="${i < challenge.count ? 'on' : ''}"></b>`).join('')}</span>`;
}

function onPainted() {
  const used = plainName(state.color);
  if (used && !stats.colors.includes(used)) record((st) => st.colors.push(used));
  if (!challenge || challenge.count >= challenge.goal || state.color !== challenge.hex) return;
  challenge.count++;
  renderChallenge();
  if (challenge.count >= challenge.goal) {
    speak(words('¡Muy bien! Reto conseguido', 'Well done! Challenge complete'));
    record((st) => st.challenges++);
  }
  else speak(words(...COUNT_WORDS[challenge.count]));
}

function stopChallenge() {
  challenge = null;
  renderChallenge();
}

el.challengeBtn.addEventListener('click', () => (challenge ? stopChallenge() : newChallenge()));
// Tocar el aviso repite el reto, o da otro si ya está conseguido.
el.challenge.addEventListener('click', () => {
  if (!challenge) return;
  if (challenge.count >= challenge.goal) newChallenge();
  else speak(challengeWords(challenge));
});

// ================================================================ pegatinas

// Lo que se ha hecho (para ganar pegatinas). Se guarda en el dispositivo y no se pierde al borrar dibujos.
const STATS_KEY = 'colorete-stats';
const stats = Object.assign(
  { saved: [], levels: [], guided: [], challenges: 0, mixes: [], colors: [], photos: 0, stickers: {} },
  JSON.parse(localStorage.getItem(STATS_KEY) || '{}')
);

const STICKERS = [
  { id: 'primer-dibujo', icon: '🎨', name: 'Primer dibujo', how: 'Guarda tu primer dibujo', ok: (s) => s.saved.length >= 1 },
  { id: 'cinco-dibujos', icon: '🖼️', name: 'Pequeño artista', how: 'Guarda 5 dibujos', ok: (s) => s.saved.length >= 5 },
  { id: 'diez-dibujos', icon: '🏆', name: 'Gran artista', how: 'Guarda 10 dibujos', ok: (s) => s.saved.length >= 10 },
  { id: 'niveles', icon: '🧭', name: 'Explorador', how: 'Guarda un dibujo fácil, uno medio y uno difícil', ok: (s) => ['facil', 'medio', 'dificil'].every((l) => s.levels.includes(l)) },
  { id: 'por-numeros', icon: '🔢', name: 'Por números', how: 'Termina un dibujo por números', ok: (s) => s.guided.length >= 1 },
  { id: 'numeros-5', icon: '⭐', name: 'Estrella de los números', how: 'Termina 5 dibujos por números', ok: (s) => s.guided.length >= 5 },
  { id: 'reto', icon: '🎯', name: 'Primer reto', how: 'Consigue un reto', ok: (s) => s.challenges >= 1 },
  { id: 'retos-10', icon: '🥇', name: 'Campeón de retos', how: 'Consigue 10 retos', ok: (s) => s.challenges >= 10 },
  { id: 'mezcla', icon: '🧪', name: 'Primera mezcla', how: 'Mezcla dos colores en el laboratorio', ok: (s) => s.mixes.length >= 1 },
  { id: 'mezclas', icon: '🌈', name: 'Sabio de las mezclas', how: 'Descubre las 10 mezclas del laboratorio', ok: (s) => s.mixes.length >= Object.keys(MIXES).length },
  { id: 'colores-10', icon: '🖍️', name: 'Muchos colores', how: 'Pinta con 10 colores distintos', ok: (s) => s.colors.length >= 10 },
  { id: 'colores-todos', icon: '🦄', name: 'Todos los colores', how: 'Pinta con los 24 colores de la paleta normal', ok: (s) => PALETTES.normal.colors.every(([, n]) => s.colors.includes(n)) },
  { id: 'foto', icon: '📷', name: 'Fotógrafo', how: 'Convierte una foto en dibujo', ok: (s) => s.photos >= 1 },
];

const stickerQueue = [];
const stickerDialog = $('#sticker-dialog');

/** Apunta algo hecho y da las pegatinas nuevas que toquen. */
function record(change) {
  change(stats);
  const fresh = STICKERS.filter((k) => !stats.stickers[k.id] && k.ok(stats));
  for (const k of fresh) stats.stickers[k.id] = Date.now();
  localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  if (fresh.length) {
    stickerQueue.push(...fresh);
    if (!stickerDialog.open) showNextSticker();
  }
}

function showNextSticker() {
  const k = stickerQueue.shift();
  if (!k) return;
  $('#sticker-icon').textContent = k.icon;
  $('#sticker-name').textContent = k.name;
  $('#sticker-how').textContent = k.how;
  // Otro diálogo abierto (mezclas, ajustes) queda debajo: el de la pegatina va encima.
  stickerDialog.showModal();
  speak(words(`¡Pegatina nueva! ${k.name}`, 'New sticker!'), { queue: true });
}

$('#sticker-ok').addEventListener('click', () => stickerDialog.close());
stickerDialog.addEventListener('close', () => setTimeout(showNextSticker, 250));

function renderStickers() {
  const got = STICKERS.filter((k) => stats.stickers[k.id]).length;
  $('#sticker-count').textContent = `${got} de ${STICKERS.length}`;
  $('#sticker-grid').innerHTML = STICKERS.map((k) => {
    const on = !!stats.stickers[k.id];
    return `
      <div class="sticker${on ? ' is-on' : ''}">
        <span class="st-icon" aria-hidden="true">${on ? k.icon : '?'}</span>
        <strong>${on ? k.name : '???'}</strong>
        <small>${k.how}</small>
      </div>`;
  }).join('');
}

// ================================================================ ficha para imprimir

// Una hoja A4 (a 150 ppp): el dibujo en blanco y su nombre para practicar la letra,
// en renglones con pauta: modelo, punteado para repasar y en blanco para escribirlo solo.
const SHEET_W = 1240;
const SHEET_H = 1754;
const SHEET_FONT = 'ui-rounded, "Nunito", "Segoe UI", system-ui, sans-serif';
const sheetDialog = $('#sheet-dialog');
let sheetUpper = true;
let sheetCanvas = null;

function drawSheet() {
  const c = document.createElement('canvas');
  c.width = SHEET_W;
  c.height = SHEET_H;
  const x = c.getContext('2d');
  const M = 80;
  x.fillStyle = '#fff';
  x.fillRect(0, 0, SHEET_W, SHEET_H);

  // Nombre y fecha
  x.fillStyle = '#2d2a32';
  x.strokeStyle = '#2d2a32';
  x.lineWidth = 2;
  x.font = `700 30px ${SHEET_FONT}`;
  x.textBaseline = 'alphabetic';
  x.fillText('Nombre:', M, 130);
  x.fillText('Fecha:', 820, 130);
  x.beginPath();
  x.moveTo(M + 130, 132); x.lineTo(780, 132);
  x.moveTo(820 + 100, 132); x.lineTo(SHEET_W - M, 132);
  x.stroke();

  // El dibujo, en blanco para colorearlo
  const D = 860;
  const dx = (SHEET_W - D) / 2;
  const dy = 180;
  x.drawImage(el.lines, dx, dy, D, D);
  x.strokeStyle = '#d9cfc5';
  x.lineWidth = 3;
  x.beginPath();
  x.roundRect(dx - 20, dy - 20, D + 40, D + 40, 28);
  x.stroke();

  // Renglones para escribir el nombre
  const list = uniqueTexts(drawingWords(state.drawing)).map((t) => (sheetUpper ? t.text.toLocaleUpperCase(t.lang) : t.text));
  const rows = list.length > 1 ? list.flatMap((w) => [['model', w], ['trace', w]]) : [['model', list[0]], ['trace', list[0]], ['blank', list[0]]];
  const top = dy + D + 60;
  const rowH = (SHEET_H - 90 - top) / rows.length;
  const maxW = SHEET_W - 2 * M - 60;
  // Un mismo tamaño de letra para todos los renglones, el que quepa en el ancho.
  let F = (rowH * 0.62) / 0.72;
  x.font = `600 ${F}px ${SHEET_FONT}`;
  const widest = Math.max(...list.map((w) => x.measureText(w).width));
  if (widest > maxW) F *= maxW / widest;

  rows.forEach(([kind, word], i) => {
    const base = top + rowH * i + rowH * 0.78;
    const cap = base - F * 0.72;
    const mid = base - F * 0.52;
    // pauta: línea de arriba y de abajo seguidas, la del medio a trazos
    x.setLineDash([]);
    x.strokeStyle = '#9ec5e8';
    x.lineWidth = 2.5;
    x.beginPath();
    x.moveTo(M, cap); x.lineTo(SHEET_W - M, cap);
    x.moveTo(M, base); x.lineTo(SHEET_W - M, base);
    x.stroke();
    x.setLineDash([10, 10]);
    x.strokeStyle = '#c9def0';
    x.beginPath();
    x.moveTo(M, mid); x.lineTo(SHEET_W - M, mid);
    x.stroke();
    x.setLineDash([]);

    x.font = `600 ${F}px ${SHEET_FONT}`;
    x.textBaseline = 'alphabetic';
    const tx = M + 30;
    if (kind === 'model') {
      x.fillStyle = '#2d2a32';
      x.fillText(word, tx, base);
    } else if (kind === 'trace') {
      // en gris clarito, para repasarlo por encima con el lápiz
      x.fillStyle = '#d6d0dc';
      x.fillText(word, tx, base);
    } else {
      // un puntito donde empezar
      x.fillStyle = '#ff7a59';
      x.beginPath();
      x.arc(tx - 8, base - F * 0.26, 7, 0, Math.PI * 2);
      x.fill();
    }
  });

  x.fillStyle = '#a79fae';
  x.font = `600 22px ${SHEET_FONT}`;
  x.textAlign = 'center';
  x.fillText('Colorete · colorete.piconeratech.com', SHEET_W / 2, SHEET_H - 40);
  return c;
}

function renderSheetPreview() {
  sheetCanvas = drawSheet();
  $('#sheet-preview').src = sheetCanvas.toDataURL('image/png');
  $$('#sheet-case [data-case]').forEach((b) => b.classList.toggle('is-active', (b.dataset.case === 'upper') === sheetUpper));
}

$('#btn-sheet').addEventListener('click', () => {
  if (!state.drawing || !el.loading.hidden) return;
  renderSheetPreview();
  sheetDialog.showModal();
});
$('#sheet-case').addEventListener('click', (e) => {
  const b = e.target.closest('[data-case]');
  if (!b) return;
  sheetUpper = b.dataset.case === 'upper';
  renderSheetPreview();
});
$('#sheet-close').addEventListener('click', () => sheetDialog.close());
sheetDialog.addEventListener('click', (e) => {
  if (e.target === sheetDialog) sheetDialog.close();
});
$('#sheet-download').addEventListener('click', () => {
  if (sheetCanvas) exportImage(sheetCanvas, `ficha-${state.drawing.name}`);
});
$('#sheet-print').addEventListener('click', () => {
  if (!sheetCanvas) return;
  const img = $('#print-sheet img');
  img.src = sheetCanvas.toDataURL('image/png');
  sheetDialog.close();
  // Espera a que la imagen esté lista antes de abrir el diálogo de imprimir.
  img.decode().catch(() => {}).then(() => window.print());
});

// ================================================================ laboratorio de mezclas

const mixDialog = $('#mix-dialog');
const mix = { pots: [null, null] };

const paintWords = ([, name]) => words(name, EN_COLORS[name]);

/** «Amarillo y azul hacen verde» / «Yellow and blue make green», según el idioma elegido. */
function mixSentence(a, b, r) {
  const low = (t) => t.toLowerCase();
  const es = `${a[1]} y ${low(b[1])} hacen ${low(r[1])}`;
  const [ea, eb, er] = [a, b, r].map(([, n]) => EN_COLORS[n]);
  return words(es, `${ea} and ${low(eb)} make ${low(er)}`);
}

function renderMix() {
  $$('#mix-dialog .pot[data-pot]').forEach((pot, i) => {
    const p = mix.pots[i];
    pot.classList.toggle('is-empty', !p);
    pot.style.setProperty('--c', p ? p[0] : 'transparent');
    pot.querySelector('span').textContent = p ? wordsText(paintWords(p)) : '?';
  });
  const res = $('#mix-result');
  const r = mix.pots[0] && mix.pots[1] ? mixOf(mix.pots[0], mix.pots[1]) : null;
  res.classList.toggle('is-empty', !r);
  res.style.setProperty('--c', r ? r[0] : 'transparent');
  res.querySelector('span').textContent = r ? wordsText(paintWords(r)) : '?';
  $('#mix-sentence').innerHTML = r
    ? mixSentence(mix.pots[0], mix.pots[1], r).map((t) => `<span lang="${t.lang}">${escapeHtml(t.text)}</span>`).join('')
    : '<span>Elige dos pinturas y mira qué color sale</span>';
  $('#mix-use').disabled = !r;
  return r;
}

function openMix() {
  mix.pots = [null, null];
  $('#mix-paints').innerHTML = MIX_PAINTS.map(
    (p, i) => `<button class="mix-paint" data-paint="${i}" style="--c:${p[0]}"><i></i><span>${escapeHtml(wordsText(paintWords(p)))}</span></button>`
  ).join('');
  renderMix();
  mixDialog.showModal();
}

$('#mix-paints').addEventListener('click', (e) => {
  const b = e.target.closest('[data-paint]');
  if (!b) return;
  const paint = MIX_PAINTS[b.dataset.paint];
  // Con los dos botes llenos, una pintura nueva empieza otra mezcla.
  if (mix.pots[0] && mix.pots[1]) mix.pots = [paint, null];
  else mix.pots[mix.pots[0] ? 1 : 0] = paint;
  const r = renderMix();
  if (r) {
    const res = $('#mix-result');
    res.classList.remove('is-new');
    void res.offsetWidth; // para que la animación vuelva a empezar
    res.classList.add('is-new');
    // Aquí la voz es lo importante: dice la mezcla aunque los colores no se digan al pulsarlos.
    speak(mixSentence(mix.pots[0], mix.pots[1], r));
    const key = [mix.pots[0][1], mix.pots[1][1]].sort().join('+');
    if (MIXES[key] && !stats.mixes.includes(key)) record((st) => st.mixes.push(key));
  } else if (settings.speak) speak(paintWords(paint));
});

// Tocar un bote lo vacía.
$$('#mix-dialog .pot[data-pot]').forEach((pot) =>
  pot.addEventListener('click', () => {
    mix.pots[pot.dataset.pot] = null;
    renderMix();
  })
);
$('#mix-result').addEventListener('click', () => {
  const r = renderMix();
  if (r) speak(mixSentence(mix.pots[0], mix.pots[1], r));
});
$('#mix-again').addEventListener('click', () => {
  mix.pots = [null, null];
  renderMix();
});
$('#mix-use').addEventListener('click', () => {
  const r = renderMix();
  mixDialog.close();
  if (r) selectColor(r[0], { quiet: true });
});
$('#mix-close').addEventListener('click', () => mixDialog.close());
mixDialog.addEventListener('click', (e) => {
  if (e.target === mixDialog) mixDialog.close();
});

// ================================================================ foto -> dibujo

const photoDialog = $('#photo-dialog');
const photoCanvas = $('#photo-canvas');
let photoGray = null;
let photoTimer = null;

function renderPhotoPreview() {
  if (!photoGray) return;
  const lines = lineArt(photoGray, +$('#photo-detail').value, +$('#photo-thick').value, 1000);
  const ctx = photoCanvas.getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, 1000, 1000);
  ctx.drawImage(lines, 0, 0);
  photoCanvas.lines = lines;
  $('#photo-loading').hidden = true;
}

function schedulePhotoPreview() {
  $('#photo-loading').hidden = false;
  clearTimeout(photoTimer);
  photoTimer = setTimeout(renderPhotoPreview, 60);
}

$('#photo-input').addEventListener('change', async (e) => {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;
  photoGray = null;
  const ctx = photoCanvas.getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, 1000, 1000);
  $('#photo-loading').hidden = false;
  $('#photo-name').value = '';
  $('#photo-ok').disabled = true;
  photoDialog.showModal();
  try {
    photoGray = await loadPhoto(file);
  } catch {
    photoDialog.close();
    toast('No he podido abrir esa imagen');
    return;
  }
  $('#photo-ok').disabled = false;
  schedulePhotoPreview();
});

$('#photo-detail').addEventListener('input', schedulePhotoPreview);
$('#photo-thick').addEventListener('input', schedulePhotoPreview);
$('#photo-cancel').addEventListener('click', () => photoDialog.close());

$('#photo-ok').addEventListener('click', async () => {
  if (!photoCanvas.lines) return;
  const all = await photos.all().catch(() => []);
  const name = $('#photo-name').value.trim() || `Mi foto ${all.length + 1}`;
  const id = 'foto-' + Date.now().toString(36);
  const thumbC = document.createElement('canvas');
  thumbC.width = thumbC.height = 360;
  const tctx = thumbC.getContext('2d');
  tctx.fillStyle = '#fff';
  tctx.fillRect(0, 0, 360, 360);
  tctx.drawImage(photoCanvas.lines, 0, 0, 360, 360);
  const [lines, thumb] = await Promise.all([toBlob(photoCanvas.lines), toBlob(thumbC)]);
  try {
    await photos.put({ id, name, lines, thumb, created: Date.now() });
    record((st) => st.photos++);
  } catch {
    toast('No se ha podido guardar la foto 😕');
    return;
  }
  photoDialog.close();
  photoGray = null;
  location.hash = `#/pintar/${id}`;
});

// ================================================================ guardar y exportar

function composite(colorSrc, linesSrc, size) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, size, size);
  ctx.drawImage(colorSrc, 0, 0, size, size);
  ctx.drawImage(linesSrc, 0, 0, size, size);
  return c;
}

const toBlob = (canvas) => new Promise((res) => canvas.toBlob(res, 'image/png'));

async function save(silent = false) {
  if (!state.drawing) return;
  const id = state.workId || Date.now().toString(36);
  const [color, thumb] = await Promise.all([toBlob(el.color), toBlob(composite(el.color, el.lines, 360))]);
  try {
    await store.put({ id, drawingId: state.drawing.id, color, thumb, updated: Date.now() });
  } catch (err) {
    toast('No se ha podido guardar 😕');
    return;
  }
  state.dirty = false;
  if (!state.workId) {
    state.workId = id;
    if (location.hash.startsWith('#/pintar/')) history.replaceState(null, '', `#/obra/${id}`);
  }
  toast(silent ? 'Dibujo guardado en «Mis dibujos»' : '¡Guardado!');
  record((st) => {
    if (!st.saved.includes(id)) st.saved.push(id);
    if (!st.levels.includes(state.drawing.level)) st.levels.push(state.drawing.level);
  });
}

$('#btn-save').addEventListener('click', () => save());

async function exportImage(canvas, name) {
  const blob = await toBlob(canvas);
  const filename = `colorete-${name.toLowerCase().replace(/[^a-z0-9áéíóúñü]+/gi, '-')}.png`;
  // Descarga directa en todos los dispositivos (sin abrir el menú de compartir).
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  toast('Descargando la imagen…');
}

$('#btn-share').addEventListener('click', () => {
  if (state.drawing) exportImage(composite(el.color, el.lines, SIZE), state.drawing.name);
});

// ================================================================ utilidades

let toastTimer;
function toast(msg) {
  el.toast.textContent = msg;
  el.toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.toast.classList.remove('show'), 2000);
}

// Guarda si se cierra o se oculta la app con cambios sin guardar.
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden' && state.dirty && !el.editor.hidden) save(true);
});

// ================================================================ arranque

renderPalette();
updateHistoryButtons();
route();

// La primera vez con pegatinas: los dibujos que ya estaban guardados también cuentan (sin celebrarlo).
if (!localStorage.getItem(STATS_KEY)) {
  store.all().then((works) => {
    for (const w of works) {
      if (!stats.saved.includes(w.id)) stats.saved.push(w.id);
      const level = getBuiltIn(w.drawingId)?.level;
      if (level && !stats.levels.includes(level)) stats.levels.push(level);
    }
    for (const k of STICKERS) if (!stats.stickers[k.id] && k.ok(stats)) stats.stickers[k.id] = Date.now();
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  }).catch(() => {});
}

if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
