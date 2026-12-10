// Convierte una foto en un dibujo de líneas para colorear.
// Idea: suavizar la imagen, buscar dónde cambia el tono (bordes), limpiar puntitos
// sueltos y cerrar huecos pequeños para que el cubo de pintura no se escape.

const WORK = 700; // tamaño de trabajo (más pequeño = más rápido)

export async function loadPhoto(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((resolve, reject) => {
      const i = new Image();
      i.onload = () => resolve(i);
      i.onerror = reject;
      i.src = url;
    });
    // Escala de grises, encajada en un cuadrado con fondo blanco.
    const c = document.createElement('canvas');
    c.width = c.height = WORK;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, WORK, WORK);
    const k = Math.min(WORK / img.naturalWidth, WORK / img.naturalHeight);
    const w = img.naturalWidth * k;
    const h = img.naturalHeight * k;
    ctx.drawImage(img, (WORK - w) / 2, (WORK - h) / 2, w, h);
    // Tres canales: brillo y dos de color (para ver bordes entre colores igual de claros,
    // como rojo y verde).
    const d = ctx.getImageData(0, 0, WORK, WORK).data;
    const n = WORK * WORK;
    const ch = [new Float32Array(n), new Float32Array(n), new Float32Array(n)];
    for (let i = 0, p = 0; p < n; i += 4, p++) {
      const r = d[i], g = d[i + 1], b = d[i + 2];
      ch[0][p] = r * 0.299 + g * 0.587 + b * 0.114;
      ch[1][p] = 128 + (r - g) * 0.5;
      ch[2][p] = 128 + ((r + g) / 2 - b) * 0.5;
    }
    return ch;
  } finally {
    URL.revokeObjectURL(url);
  }
}

function boxBlur(src, r) {
  const N = WORK;
  const tmp = new Float32Array(N * N);
  const out = new Float32Array(N * N);
  const inv = 1 / (2 * r + 1);
  for (let y = 0; y < N; y++) {
    const row = y * N;
    let acc = src[row] * (r + 1);
    for (let x = 1; x <= r; x++) acc += src[row + Math.min(x, N - 1)];
    for (let x = 0; x < N; x++) {
      tmp[row + x] = acc * inv;
      acc += src[row + Math.min(x + r + 1, N - 1)] - src[row + Math.max(x - r, 0)];
    }
  }
  for (let x = 0; x < N; x++) {
    let acc = tmp[x] * (r + 1);
    for (let y = 1; y <= r; y++) acc += tmp[Math.min(y, N - 1) * N + x];
    for (let y = 0; y < N; y++) {
      out[y * N + x] = acc * inv;
      acc += tmp[Math.min(y + r + 1, N - 1) * N + x] - tmp[Math.max(y - r, 0) * N + x];
    }
  }
  return out;
}

const blur2 = (src, r) => boxBlur(boxBlur(src, r), r);

function morph(mask, grow) {
  const N = WORK;
  const out = new Uint8Array(mask.length);
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const i = y * N + x;
      const a = mask[i];
      const l = x > 0 ? mask[i - 1] : a;
      const r = x < N - 1 ? mask[i + 1] : a;
      const u = y > 0 ? mask[i - N] : a;
      const d = y < N - 1 ? mask[i + N] : a;
      out[i] = grow ? a | l | r | u | d : a & l & r & u & d;
    }
  }
  return out;
}

function removeSpecks(mask, minArea) {
  const N = WORK;
  const seen = new Uint8Array(mask.length);
  const stack = new Int32Array(mask.length);
  const comp = new Int32Array(mask.length);
  for (let s = 0; s < mask.length; s++) {
    if (!mask[s] || seen[s]) continue;
    let top = 0;
    let n = 0;
    stack[top++] = s;
    seen[s] = 1;
    while (top) {
      const i = stack[--top];
      comp[n++] = i;
      const x = i % N;
      const nb = [x > 0 ? i - 1 : -1, x < N - 1 ? i + 1 : -1, i - N, i + N];
      for (const j of nb) {
        if (j >= 0 && j < mask.length && mask[j] && !seen[j]) {
          seen[j] = 1;
          stack[top++] = j;
        }
      }
    }
    if (n < minArea) for (let k = 0; k < n; k++) mask[comp[k]] = 0;
  }
  return mask;
}

/**
 * detail: 1 (pocas líneas) … 5 (muchas)   thickness: 1 … 3
 * Devuelve un lienzo de `size` px con líneas negras sobre fondo transparente.
 */
export function lineArt(channels, detail = 3, thickness = 2, size = 1000) {
  const di = Math.min(Math.max(detail, 1), 5) - 1;
  const r1 = [4, 3, 2, 2, 1][di];
  const t = [16, 12, 9, 6, 4][di];
  const minArea = [160, 110, 70, 40, 20][di];

  const n = channels[0].length;
  let mask = new Uint8Array(n);
  channels.forEach((c, k) => {
    const smooth = blur2(c, r1);
    const wide = blur2(smooth, r1 * 2 + 2);
    if (k === 0) {
      // brillo: línea en el lado oscuro del borde
      for (let i = 0; i < n; i++) if (wide[i] - smooth[i] > t) mask[i] = 1;
    } else {
      // color: línea en cualquier lado (los canales de color no tienen "oscuro")
      const tc = t * 0.9;
      for (let i = 0; i < n; i++) if (Math.abs(wide[i] - smooth[i]) > tc) mask[i] = 1;
    }
  });

  // Cerrar huecos pequeños (crecer y encoger) y quitar puntitos sueltos.
  mask = morph(morph(mask, true), true);
  mask = morph(morph(mask, false), false);
  mask = removeSpecks(mask, minArea);
  for (let k = 1; k < thickness; k++) mask = morph(mask, true);

  const small = document.createElement('canvas');
  small.width = small.height = WORK;
  const sctx = small.getContext('2d');
  const img = sctx.createImageData(WORK, WORK);
  for (let i = 0; i < mask.length; i++) {
    if (mask[i]) {
      img.data[i * 4] = 0;
      img.data[i * 4 + 1] = 0;
      img.data[i * 4 + 2] = 0;
      img.data[i * 4 + 3] = 255;
    }
  }
  sctx.putImageData(img, 0, 0);

  const out = document.createElement('canvas');
  out.width = out.height = size;
  const octx = out.getContext('2d');
  octx.imageSmoothingEnabled = true;
  octx.imageSmoothingQuality = 'high';
  octx.drawImage(small, 0, 0, size, size);
  return out;
}
