import { openDB } from 'idb';
let dbp; const db = () => (dbp ||= openDB('pickbright', 3, { upgrade(d, from) { if (from < 1) { d.createObjectStore('scans', { keyPath: 'id', autoIncrement: true }); d.createObjectStore('favs', { keyPath: 'code' }); d.createObjectStore('mine', { keyPath: 'code' }); } if (from < 2) d.createObjectStore('photos', { keyPath: 'code' }); if (from < 3) d.createObjectStore('shelf', { keyPath: 'code' }); } }));
const safe = (f, d) => f().catch((e) => { console.warn('store', e); return d; });
const changed = () => globalThis.dispatchEvent?.(new Event('pickbright:changed'));
export const addScan = (x) => safe(async () => { await (await db()).add('scans', { ...x, at: Date.now() }); changed(); });
export const scans = () => safe(async () => (await (await db()).getAll('scans')).sort((a, b) => b.at - a.at), []);
export const favs = () => safe(async () => (await (await db()).getAll('favs')).sort((a, b) => b.at - a.at), []);
export const isFav = (c) => safe(async () => !!(await (await db()).get('favs', c)), false);
export const toggleFav = (p) => safe(async () => { const d = await db(); if (await d.get('favs', p.code)) { await d.delete('favs', p.code); setGone({ ...gone(), [p.code]: Date.now() }); changed(); return false; } await d.put('favs', { ...p, at: Date.now() }); const { [p.code]: _, ...g } = gone(); setGone(g); changed(); return true; }, false);
export const getMine = (c) => safe(async () => (await db()).get('mine', c));
/** Photos kept on the phone: products that were opened, and the person's own. Read once at start, so lists can show them at once. */
export const shots = new Map();
export const loadShots = () => safe(async () => { const d = await db(), all = (await d.getAll('photos')).sort((a, b) => b.at - a.at); let n = 0; for (const x of all) if (x.own || n++ < 250) shots.set(x.code, x.img); else d.delete('photos', x.code); });
export const saveShot = (code, img, own = false) => { shots.set(code, img); return safe(async () => (await db()).put('photos', { code, img, own, at: Date.now() })); };
export const mine = () => safe(async () => (await db()).getAll('mine'), []);
/** Unlike the others this one throws, because the person must know if saving failed. */
export const saveMine = async (p) => (await db()).put('mine', { ...p, at: Date.now() });
// Products the person un-saved, with the time, so an account can remove them on their other phones too.
const G = 'pickbright.gone', gone = () => { try { return JSON.parse(localStorage.getItem(G)) || {}; } catch { return {}; } }, setGone = (g) => { try { localStorage.setItem(G, JSON.stringify(g)); } catch { /* private mode */ } };
/** The person's own cosmetics. `cat` is the kind they put it under. */
export const shelf = () => safe(async () => (await (await db()).getAll('shelf')).sort((a, b) => b.at - a.at), []);
export const setShelf = (p, on) => safe(async () => { const d = await db(), g = gone(), k = 'shelf:' + p.code; if (on) { const { id, status, cc, ...x } = p; await d.put('shelf', { ...x, at: Date.now() }); delete g[k]; } else { await d.delete('shelf', p.code); g[k] = Date.now(); } setGone(g); changed(); });
/** What an account keeps: the last scan of every product found, and the saved ones. Products the person added live only on this phone, so another phone could not open them. */
export async function localItems() {
  const d = await db(), out = new Map(), s = (x, n) => String(x || '').slice(0, n);
  const item = (list, x) => ({ list, code: x.code, name: s(x.name, 200), brand: s(x.brand, 100), img: /^data:/.test(x.img || '') ? '' : s(x.img, 300), kind: x.kind === 'beauty' ? 'beauty' : 'food', score: x.score ?? null, cat: s(x.cat, 40) || null, gone: false, at: x.at });
  for (const x of await d.getAll('scans')) if (x.status === 'found' && x.source !== 'me' && !(out.get('s' + x.code)?.at >= x.at)) out.set('s' + x.code, item('scan', x));
  for (const x of await d.getAll('favs')) if (x.source !== 'me') out.set('f' + x.code, item('fav', x));
  for (const x of await d.getAll('shelf')) if (x.source !== 'me') out.set('shelf:' + x.code, item('shelf', x));
  for (const [k, at] of Object.entries(gone())) { const onShelf = k.startsWith('shelf:'), code = k.replace('shelf:', ''), id = onShelf ? k : 'f' + k; if (!out.has(id)) out.set(id, { ...item(onShelf ? 'shelf' : 'fav', { code, at }), gone: true }); }
  return [...out.values()];
}
/** Takes over what another phone of the same person did later. */
export async function applyItems(rows) {
  const d = await db(), g = gone(), all = await d.getAll('scans');
  for (const { list, gone: out, ...x } of rows) {
    if (list !== 'scan') { const store = list === 'fav' ? 'favs' : 'shelf', k = list === 'fav' ? x.code : 'shelf:' + x.code; if (out) { await d.delete(store, x.code); g[k] = x.at; } else { await d.put(store, x); delete g[k]; } continue; }
    if (out) for (const o of all) if (o.code === x.code && o.at <= x.at) await d.delete('scans', o.id);
    if (!out) await d.add('scans', { ...x, status: 'found' });
  }
  setGone(g);
}
/** Name, photo and routine: only on this phone. */
const ME = 'pickbright.me', RO = 'pickbright.routine', get = (k) => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } }, put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } }, forget = () => { try { localStorage.removeItem(ME); localStorage.removeItem(RO); } catch { /* private mode */ } };
export const me = () => get(ME), saveMe = (x) => put(ME, x), routine = () => get(RO), saveRoutine = (x) => put(RO, x);
export const clearPersonal = async () => { const d = await db(); await Promise.all(['scans', 'favs', 'shelf'].map((s) => d.clear(s))); setGone({}); forget(); };
export const wipe = async () => { const d = await db(); await Promise.all(['scans', 'favs', 'shelf', 'mine', 'photos'].map((s) => d.clear(s))); shots.clear(); setGone({}); forget(); };
const K = 'pickbright.settings';
export const settings = () => { try { return JSON.parse(localStorage.getItem(K)) || {}; } catch { return {}; } };
export const saveSettings = (s) => { try { localStorage.setItem(K, JSON.stringify(s)); } catch { /* private mode: settings last for this visit */ } };
