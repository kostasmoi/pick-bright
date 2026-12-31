// Reads the packed catalog inside the iPhone app, see ios-port/pack.mjs. Needs iOS 16.4 (DecompressionStream).
const lists = new Map();
const list = (dir) => { if (!lists.has(dir)) lists.set(dir, fetch(`/data/${dir}.list.json`).then((r) => r.json()).catch((e) => { lists.delete(dir); console.warn('catalog', dir, e); return {}; })); return lists.get(dir); };
/** The parsed file, or null when the catalog has no such file. */
export async function bundled(p) {
  const cut = p.lastIndexOf('/'); if (cut < 0) return (await fetch('/data/' + p)).json();
  const dir = p.slice(0, cut).replace(/\//g, '-'), all = await list(dir), name = p.slice(cut + 1).replace(/\.json$/, '');
  if (!Object.hasOwn(all, name)) return null;
  const [at, n] = all[name], r = await fetch(`/data/${dir}.bin`, { headers: { Range: `bytes=${at}-${at + n - 1}` } }), b = await r.arrayBuffer();
  if (b.byteLength !== n) throw new Error(`catalog ${p}: ${b.byteLength} of ${n} bytes`);
  return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).json();
}
