import { DRAWINGS, LEVELS, getDrawing, renderSVG } from './drawings.js';
import { store } from './store.js';

const SIZE = 1000; // resolución interna del lienzo (px)
const MAX_UNDO = 12;
const LINE_T = 90; // a partir de esta opacidad, un píxel cuenta como línea (frontera del cubo)

const COLORS = [
  '#e63946', '#ff6b6b', '#ff8fab', '#ffc8dd',
  '#f77f00', '#fcbf49', '#ffe066', '#fff3b0',
  '#6aa51d', '#b5e48c', '#2a9d8f', '#1b5e20',
  '#4cc9f0', '#a2d2ff', '#1982c4', '#3a0ca3',
  '#7b2cbf', '#c77dff', '#8d5524', '#d4a373',
  '#f1c27d', '#ffffff', '#adb5bd', '#343a40',
];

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
};

const cctx = el.color.getContext('2d', { willReadFrequently: true });
const lctx = el.lines.getContext('2d', { willReadFrequently: true });
for (const c of [el.color, el.lines]) {
  c.width = SIZE;
  c.height = SIZE;
}

const state = {
  drawing: null,
  workId: null,
  tool: 'fill',
  color: COLORS[0],
  size: 24,
  undo: [],
  redo: [],
  dirty: false,
  linesAlpha: null,
  view: { s: 1, tx: 0, ty: 0, side: 0, bx: 0, by: 0 },
  loadToken: 0,
};

// ================================================================ portada

let levelFilter = 'todos';

function starsFor(level) {
  return '★'.repeat(LEVELS[level].stars);
}

function renderDrawingGrid() {
  const list = DRAWINGS.filter((d) => levelFilter === 'todos' || d.level === levelFilter);
  el.drawingGrid.innerHTML = list
    .map(
      (d) => `
      <button class="card" data-drawing="${d.id}">
        <div class="thumb">${renderSVG(d)}</div>
        <div class="card-info"><span>${d.name}</span><span class="stars">${starsFor(d.level)}</span></div>
      </button>`
    )
    .join('');
}

const thumbUrls = [];
async function renderWorks() {
  thumbUrls.splice(0).forEach((u) => URL.revokeObjectURL(u));
  const works = await store.all().catch(() => []);
  el.worksEmpty.hidden = works.length > 0;
  el.worksGrid.innerHTML = works
    .map((w) => {
      const d = getDrawing(w.drawingId);
      const url = URL.createObjectURL(w.thumb);
      thumbUrls.push(url);
      const date = new Date(w.updated).toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
      return `
      <div class="card" data-work="${w.id}" role="button" tabindex="0">
        <div class="thumb"><img src="${url}" alt=""></div>
        <div class="card-info"><span>${d ? d.name : 'Dibujo'}</span><small>${date}</small></div>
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
  if (tab === 'mis') renderWorks();
}

$$('.tab').forEach((t) =>
  t.addEventListener('click', () => {
    location.hash = t.dataset.tab === 'mis' ? '#/mis' : '#/';
  })
);

$('#level-chips').addEventListener('click', (e) => {
  const chip = e.target.closest('.chip');
  if (!chip) return;
  levelFilter = chip.dataset.level;
  $$('.chip').forEach((c) => c.classList.toggle('is-active', c === chip));
  renderDrawingGrid();
});

el.drawingGrid.addEventListener('click', (e) => {
  const card = e.target.closest('[data-drawing]');
  if (card) location.hash = `#/pintar/${card.dataset.drawing}`;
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
    const d = getDrawing(w.drawingId);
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
    if (section === 'pintar') await openDrawing(getDrawing(id) || DRAWINGS[0]);
    else await openWork(id);
    return;
  }

  if (!el.editor.hidden) await leaveEditor();
  el.editor.hidden = true;
  el.home.hidden = false;
  setTab(section === 'mis' ? 'mis' : 'dibujos');
}

window.addEventListener('hashchange', route);

function showEditor() {
  el.home.hidden = true;
  el.editor.hidden = false;
  requestAnimationFrame(layoutStage);
}

async function leaveEditor() {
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
  const svg = renderSVG(drawing, SIZE);
  const img = await loadImage('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg));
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
  resetView();
  cctx.clearRect(0, 0, SIZE, SIZE);
  lctx.clearRect(0, 0, SIZE, SIZE);
  const lines = await linesCanvasFor(drawing);
  if (token !== state.loadToken) return false;
  lctx.drawImage(lines, 0, 0);
  state.linesAlpha = lines.alpha;
  updateHistoryButtons();
  return true;
}

async function openDrawing(drawing) {
  state.workId = null;
  if (await prepare(drawing)) el.loading.hidden = true;
}

async function openWork(id) {
  const w = await store.get(id).catch(() => null);
  if (!w) {
    toast('No he encontrado ese dibujo');
    location.hash = '#/mis';
    return;
  }
  const drawing = getDrawing(w.drawingId);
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
  if (mode === 'draw') state.redo = [];
  if (pointers.size === 0) {
    mode = 'none';
    updateHistoryButtons();
  } else if (mode !== 'gesture') {
    mode = 'none';
  }
}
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

function fillAt(fx, fy) {
  const W = SIZE;
  const la = state.linesAlpha;
  let x = fx | 0;
  let y = fy | 0;

  // Si se ha tocado justo una línea, busca el hueco más cercano.
  if (la[y * W + x] >= LINE_T) {
    let found = false;
    for (let r = 1; r <= 10 && !found; r++) {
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
    if (!found) return;
  }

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
  }
  if (size) {
    state.size = +size.dataset.size;
    $$('.size').forEach((s) => s.classList.toggle('is-active', s === size));
  }
});
$('#sizes').style.visibility = 'hidden';

function renderPalette() {
  el.palette.innerHTML =
    COLORS.map((c) => `<button class="swatch" data-color="${c}" style="--c:${c}" aria-label="Color ${c}"></button>`).join('') +
    `<label class="swatch custom" aria-label="Elegir otro color"><input type="color" id="custom-color" value="#00b4d8"></label>`;
  selectColor(state.color);
}

function selectColor(c) {
  state.color = c;
  $$('.swatch').forEach((s) => s.classList.toggle('is-active', s.dataset.color === c));
  document.documentElement.style.setProperty('--current', c);
  if (state.tool === 'eraser') {
    $$('.tool').forEach((t) => t.classList.toggle('is-active', t.dataset.tool === 'brush'));
    state.tool = 'brush';
  }
}

el.palette.addEventListener('click', (e) => {
  const sw = e.target.closest('[data-color]');
  if (sw) selectColor(sw.dataset.color);
});
el.palette.addEventListener('input', (e) => {
  if (e.target.id === 'custom-color') {
    selectColor(e.target.value);
    e.target.parentElement.classList.add('is-active');
    e.target.parentElement.style.background = e.target.value;
  }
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
}

$('#btn-save').addEventListener('click', () => save());

async function exportImage(canvas, name) {
  const blob = await toBlob(canvas);
  const filename = `colorete-${name.toLowerCase().replace(/\s+/g, '-')}.png`;
  const file = new File([blob], filename, { type: 'image/png' });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: 'Mi dibujo de Colorete' });
      return;
    } catch (err) {
      if (err.name === 'AbortError') return;
    }
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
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

renderDrawingGrid();
renderPalette();
updateHistoryButtons();
route();

if ('serviceWorker' in navigator && location.protocol === 'https:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
