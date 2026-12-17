export interface EvidenciaComprimida {
  nombre_archivo: string;
  mime_type: string;
  contenido_base64: string;
  miniatura_data_url: string | null;
  tamano_bytes: number;
}

export interface EvidenciaOfflineRecord extends EvidenciaComprimida {
  id: string;
  fichaId: string;
  pasoId: string;
  creadoEn: string;
}

const DB_NAME = "fichas_evidencias_offline";
const STORE_NAME = "pendientes";

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || "");
      resolve(result.includes(",") ? result.split(",")[1] : result);
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

function loadImageFromFile(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("No se pudo leer la imagen."));
    };
    img.src = url;
  });
}

async function resizeToCanvasBlob(
  img: HTMLImageElement,
  maxDim: number,
  quality: number
): Promise<{ blob: Blob; mime: string }> {
  const ratio = Math.min(1, maxDim / Math.max(img.width, img.height));
  const w = Math.max(1, Math.round(img.width * ratio));
  const h = Math.max(1, Math.round(img.height * ratio));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas no disponible.");
  ctx.drawImage(img, 0, 0, w, h);

  const webpBlob = await new Promise<Blob | null>((res) =>
    canvas.toBlob(res, "image/webp", quality)
  );
  if (webpBlob && webpBlob.size > 0) {
    return { blob: webpBlob, mime: "image/webp" };
  }
  const jpgBlob = await new Promise<Blob | null>((res) =>
    canvas.toBlob(res, "image/jpeg", quality)
  );
  if (!jpgBlob) throw new Error("No se pudo comprimir la imagen.");
  return { blob: jpgBlob, mime: "image/jpeg" };
}

/** Comprime fotos a WebP/JPEG ligero (<=1280px) y genera miniatura <=320px para la BD. */
export async function comprimirArchivoEvidencia(file: File): Promise<EvidenciaComprimida> {
  if (file.type.startsWith("image/")) {
    const img = await loadImageFromFile(file);
    const principal = await resizeToCanvasBlob(img, 1280, 0.72);
    const mini = await resizeToCanvasBlob(img, 280, 0.52);
    const base64Main = await blobToBase64(principal.blob);
    const base64Mini = await blobToBase64(mini.blob);
    const ext = principal.mime === "image/webp" ? ".webp" : ".jpg";
    const baseName = file.name.replace(/\.[^.]+$/, "");

    return {
      nombre_archivo: `${baseName}${ext}`,
      mime_type: principal.mime,
      contenido_base64: base64Main,
      miniatura_data_url: `data:${mini.mime};base64,${base64Mini}`,
      tamano_bytes: principal.blob.size,
    };
  }

  if (file.size > 2 * 1024 * 1024) {
    throw new Error("El documento supera el límite de 2 MB.");
  }
  const base64 = await blobToBase64(file);
  return {
    nombre_archivo: file.name,
    mime_type: file.type || "application/octet-stream",
    contenido_base64: base64,
    miniatura_data_url: null,
    tamano_bytes: file.size,
  };
}

function openOfflineDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "id" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function guardarEvidenciaOffline(record: EvidenciaOfflineRecord): Promise<void> {
  const db = await openOfflineDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    tx.objectStore(STORE_NAME).put(record);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function listarEvidenciasOffline(fichaId: string): Promise<EvidenciaOfflineRecord[]> {
  const db = await openOfflineDb();
  const all = await new Promise<EvidenciaOfflineRecord[]>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const req = tx.objectStore(STORE_NAME).getAll();
    req.onsuccess = () => resolve((req.result as EvidenciaOfflineRecord[]) || []);
    req.onerror = () => reject(req.error);
  });
  return all.filter((item) => item.fichaId === fichaId);
}

export async function eliminarEvidenciaOffline(id: string): Promise<void> {
  const db = await openOfflineDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    tx.objectStore(STORE_NAME).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}
