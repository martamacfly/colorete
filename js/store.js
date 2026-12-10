// Guardado en IndexedDB (aguanta imágenes grandes, a diferencia de localStorage).
//  - works:    dibujos coloreados  { id, drawingId, color: Blob, thumb: Blob, updated }
//  - drawings: fotos convertidas   { id, name, lines: Blob, thumb: Blob, created }

const DB_NAME = 'colorete';
let dbPromise;

function db() {
  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 2);
      req.onupgradeneeded = () => {
        const d = req.result;
        if (!d.objectStoreNames.contains('works')) d.createObjectStore('works', { keyPath: 'id' });
        if (!d.objectStoreNames.contains('drawings')) d.createObjectStore('drawings', { keyPath: 'id' });
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }
  return dbPromise;
}

function tx(name, mode, fn) {
  return db().then(
    (d) =>
      new Promise((resolve, reject) => {
        const t = d.transaction(name, mode);
        const result = fn(t.objectStore(name));
        t.oncomplete = () => resolve(result && 'result' in result ? result.result : undefined);
        t.onerror = () => reject(t.error);
        t.onabort = () => reject(t.error);
      })
  );
}

function table(name, sortKey) {
  return {
    put: (item) => tx(name, 'readwrite', (s) => s.put(item)),
    get: (id) => tx(name, 'readonly', (s) => s.get(id)),
    remove: (id) => tx(name, 'readwrite', (s) => s.delete(id)),
    async all() {
      const list = await tx(name, 'readonly', (s) => s.getAll());
      return (list || []).sort((a, b) => b[sortKey] - a[sortKey]);
    },
  };
}

export const store = table('works', 'updated');
export const photos = table('drawings', 'created');
