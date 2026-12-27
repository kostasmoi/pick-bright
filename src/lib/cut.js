// White background for a product photo, done on the phone. A poor mask is refused, then the photo stays as it was.
const N = 320, MEAN = [0.485, 0.456, 0.406], STD = [0.229, 0.224, 0.225];
let ses;
const session = () => (ses ||= (async () => {
  const ort = await import('onnxruntime-web/wasm'); ort.env.wasm.numThreads = 1; ort.env.wasm.proxy = true; ort.env.wasm.wasmPaths = location.origin + '/cut/';
  return { ort, s: await ort.InferenceSession.create(location.origin + '/cut/u2netp.onnx', { executionProviders: ['wasm'] }) };
})().catch((e) => { ses = null; throw e; }));
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d', { willReadFrequently: true })]; };

/** Share of the frame's edge that is already near white. */
export function whiteEdge(d, w, h) { let n = 0, ok = 0; const at = (x, y) => { const i = (y * w + x) * 4; n++; if (Math.min(d[i], d[i + 1], d[i + 2]) > 236) ok++; }; for (let x = 0; x < w; x += 2) { at(x, 0); at(x, h - 1); } for (let y = 0; y < h; y += 2) { at(0, y); at(w - 1, y); } return ok / n; }
/** Is the mask one solid product? Few half-seen pixels, big enough, and filling its own outline without holes. */
export function solid(m, n) {
  let on = 0, half = 0, fill = 0, x0 = n, x1 = -1, y0 = n, y1 = -1;
  for (let y = 0; y < n; y++) { let a = -1, b = -1; for (let x = 0; x < n; x++) { const v = m[y * n + x]; if (v > 0.15 && v < 0.85) half++; if (v >= 0.5) { on++; if (a < 0) a = x; b = x; } } if (a >= 0) { fill += b - a + 1; x0 = Math.min(x0, a); x1 = Math.max(x1, b); y0 = Math.min(y0, y); y1 = y; } }
  const box = Math.max(1, (x1 - x0 + 1) * (y1 - y0 + 1));
  return on > 0.2 * n * n && half < 0.1 * on && on > 0.96 * fill && on > 0.7 * box && y1 - y0 > 0.72 * n;
}
export async function whiten(src) {
  const bmp = await createImageBitmap(src), k = Math.min(1, 400 / Math.max(bmp.width, bmp.height)), w = Math.round(bmp.width * k), h = Math.round(bmp.height * k);
  const [c, g] = canvas(w, h); g.drawImage(bmp, 0, 0, w, h); const px = g.getImageData(0, 0, w, h), out = () => c.toDataURL('image/webp', 0.85).replace(/^data:image\/png.*/s, () => c.toDataURL('image/jpeg', 0.85));
  const plain = out(); if (whiteEdge(px.data, w, h) > 0.9) return { img: plain, cut: false };
  const { ort, s } = await session(); const [, q] = canvas(N, N); q.drawImage(bmp, 0, 0, N, N); const d = q.getImageData(0, 0, N, N).data, t = new Float32Array(3 * N * N);
  let top = 1; for (let i = 0; i < d.length; i++) if (i % 4 < 3 && d[i] > top) top = d[i];
  for (let i = 0; i < N * N; i++) for (let j = 0; j < 3; j++) t[j * N * N + i] = (d[i * 4 + j] / top - MEAN[j]) / STD[j];
  const y = (await s.run({ [s.inputNames[0]]: new ort.Tensor('float32', t, [1, 3, N, N]) }))[s.outputNames[0]].data; let lo = Infinity, hi = -Infinity; for (const v of y) { if (v < lo) lo = v; if (v > hi) hi = v; }
  const m = Float32Array.from(y.subarray(0, N * N), (v) => (v - lo) / (hi - lo || 1)); if (!solid(m, N)) return { img: plain, cut: false };
  const [mc, mg] = canvas(N, N), mi = mg.createImageData(N, N); for (let i = 0; i < N * N; i++) mi.data[i * 4 + 3] = 255 * Math.min(1, Math.max(0, (m[i] - 0.1) / 0.7)); mg.putImageData(mi, 0, 0);
  g.globalCompositeOperation = 'destination-in'; g.drawImage(mc, 0, 0, w, h); g.globalCompositeOperation = 'destination-over'; g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); return { img: out(), cut: true };
}
