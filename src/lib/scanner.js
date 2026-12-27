import { validBarcode } from './text.js';
let detP;
const detector = () => (detP ||= import('barcode-detector/ponyfill').then(({ BarcodeDetector, prepareZXingModule }) => {
  prepareZXingModule({ overrides: { locateFile: (p, pre) => (p.endsWith('.wasm') ? '/wasm/' + p : pre + p) } });
  return new BarcodeDetector({ formats: ['ean_13', 'ean_8', 'upc_a', 'upc_e'] });
}).catch((e) => { detP = null; throw e; }));
export const warm = () => detector().catch(() => {});
export async function decodeImage(src) { const f = (await (await detector()).detect(src)).find((x) => validBarcode(x.rawValue)); return f?.rawValue || null; }
/** Calls onCode once, after the same valid code is read twice. Resolves to a controller; rejects when there is no camera. */
export async function startCamera(video, onCode) {
  if (!navigator.mediaDevices?.getUserMedia) throw new DOMException('no camera', 'NotFoundError');
  const stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 }, height: { ideal: 720 } } });
  const track = stream.getVideoTracks()[0]; let live = true, last = null; const stop = () => { live = false; stream.getTracks().forEach((t) => t.stop()); video.srcObject = null; };
  try { video.srcObject = stream; await video.play(); await detector(); } catch (e) { stop(); throw e; }
  (async () => { while (live) { try { if (video.readyState >= 2) { const c = await decodeImage(video); if (!live) return; if (c && c === last) { stop(); onCode(c); return; } if (c) last = c; } } catch { /* a bad frame: try the next one */ } await new Promise((r) => setTimeout(r, 110)); } })();
  return { stop, torch: track.getCapabilities?.().torch ? (on) => track.applyConstraints({ advanced: [{ torch: on }] }) : null };
}
