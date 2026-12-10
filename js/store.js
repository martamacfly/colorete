// Guardado de dibujos en IndexedDB (aguanta imágenes grandes, a diferencia de localStorage).

const DB_NAME = 'colorete';
const STORE = 'works';
let dbPromise;

function db() {
  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const s = req.result.createObjectStore(STORE, { keyPath: 'id' });
        s.createIndex('updated', 'updated');
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }
  return dbPromise;
}

function tx(mode, fn) {
  return db().then(
    (d) =>
      new Promise((resolve, reject) => {
        const t = d.transaction(STORE, mode);
        const result = fn(t.objectStore(STORE));
        t.oncomplete = () => resolve(result && 'result' in result ? result.result : undefined);
        t.onerror = () => reject(t.error);
        t.onabort = () => reject(t.error);
      })
  );
}

export const store = {
  /** work = { id, drawingId, color: Blob, thumb: Blob, updated: number } */
  put: (work) => tx('readwrite', (s) => s.put(work)),
  get: (id) => tx('readonly', (s) => s.get(id)),
  remove: (id) => tx('readwrite', (s) => s.delete(id)),
  async all() {
    const list = await tx('readonly', (s) => s.getAll());
    return (list || []).sort((a, b) => b.updated - a.updated);
  },
};
