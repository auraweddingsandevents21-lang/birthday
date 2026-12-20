export interface PhotoStore {
  lockPhoto?: string;
  polaroids: Record<string, string>;
  album: Record<string, string>;
  polaroidCaptions?: Record<string, string>;
  albumCaptions?: Record<string, string>;
}

const DB_NAME = 'lavanya_birthday_db';
const DB_VERSION = 1;
const STORE_NAME = 'photos';
const RECORD_KEY = 'store_v1';
const LEGACY_LOCAL_KEY = 'lavanya_birthday_photos_v1';

function emptyStore(): PhotoStore {
  return {
    polaroids: {},
    album: {},
    polaroidCaptions: {},
    albumCaptions: {},
  };
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = window.indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function loadPhotosAsync(): Promise<PhotoStore> {
  try {
    const db = await openDb();
    const record = await new Promise<PhotoStore | undefined>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const getReq = store.get(RECORD_KEY);
      getReq.onsuccess = () => resolve(getReq.result as PhotoStore | undefined);
      getReq.onerror = () => reject(getReq.error);
    });
    if (record) {
      return {
        lockPhoto: record.lockPhoto,
        polaroids: record.polaroids ?? {},
        album: record.album ?? {},
        polaroidCaptions: record.polaroidCaptions ?? {},
        albumCaptions: record.albumCaptions ?? {},
      };
    }
  } catch {
    // Fallback to legacy localStorage
  }

  try {
    const raw = localStorage.getItem(LEGACY_LOCAL_KEY);
    if (!raw) return emptyStore();
    const parsed = JSON.parse(raw) as Partial<PhotoStore>;
    return {
      lockPhoto: parsed.lockPhoto,
      polaroids: parsed.polaroids ?? {},
      album: parsed.album ?? {},
      polaroidCaptions: parsed.polaroidCaptions ?? {},
      albumCaptions: parsed.albumCaptions ?? {},
    };
  } catch {
    return emptyStore();
  }
}

export async function savePhotosAsync(store: PhotoStore): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(store, RECORD_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    return;
  } catch {
    // Fallback for restricted browsers
  }

  try {
    localStorage.setItem(LEGACY_LOCAL_KEY, JSON.stringify(store));
  } catch {
    // Gracefully ignore storage quota errors
  }
}

export function fileToCompressedDataUrl(file: File, maxSize = 900, quality = 0.8): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = reject;
      img.src = reader.result as string;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
