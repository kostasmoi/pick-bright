const LANG = { el: 'ell', nl: 'nld', fr: 'fra', de: 'deu', en: 'eng', pl: 'pol', ro: 'ron' };
/** Shrinks and greys a photo so reading is faster and steadier. */
async function prep(file) {
  const b = await createImageBitmap(file, { imageOrientation: 'from-image' }), k = Math.min(1, 1800 / Math.max(b.width, b.height)), c = document.createElement('canvas');
  c.width = Math.round(b.width * k); c.height = Math.round(b.height * k); const x = c.getContext('2d'); x.filter = 'grayscale(1) contrast(1.25)'; x.drawImage(b, 0, 0, c.width, c.height); b.close?.(); return c;
}
export async function readText(file, langs, onProgress) {
  const { createWorker } = await import('tesseract.js');
  const w = await createWorker([...new Set(langs.map((l) => LANG[l]).filter(Boolean))], 1, { workerPath: '/ocr/worker.min.js', corePath: '/ocr/core', langPath: '/ocr/lang', logger: (m) => m.status === 'recognizing text' && onProgress?.(m.progress) });
  try { return (await w.recognize(await prep(file))).data.text; } finally { await w.terminate(); }
}
