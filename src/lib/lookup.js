import { codeKey, shardOf, tokens, prefix, hash, fold } from './text.js';
import { classify, classifyBeauty } from './classify.js';
import { scoreFood, scoreCosmetic } from './score.js';
import { tidy, realText, addMissing } from './tidy.js';
import { getMine } from './store.js';
import additives from '../rules/additives.json';
export { additives };
let cosP; export const cosmetics = () => (cosP ||= import('../rules/cosmetics.json').then((m) => ({ rules: m.default.rules, known: new Set(m.default.vocab), asOf: m.default.asOf })));
export class Offline extends Error {}
async function json(url, ms = 12000) {
  let r; try { r = await fetch(url, { signal: AbortSignal.timeout(ms) }); } catch { throw new Offline(url); }
  if (r.status === 404) return null; if (!r.ok) throw new Offline(url + ' ' + r.status);
  if (!/json/.test(r.headers.get('content-type') || '')) return null; // a host may answer a missing file with a page
  return r.json();
}
export const data = (p) => json('/data/' + p);
const FOOD_API = 'https://world.openfoodfacts.org', BEAUTY_API = 'https://world.openbeautyfacts.org';
export const imageUrl = (p, size = 200) => {
  if (!p.img) return null; if (/^(blob|data|https):/.test(p.img)) return p.img;
  const c = p.code.padStart(13, '0'); return `https://images.${p.kind === 'beauty' ? 'openbeautyfacts' : 'openfoodfacts'}.org/images/products/${c.slice(0, 3)}/${c.slice(3, 6)}/${c.slice(6, 9)}/${c.slice(9)}/${p.img}.${size}.jpg`;
};
const fromRow = (r, kind) => ({ code: r[0], name: r[1], brand: r[2], qty: r[3], type: r[4], cat: r[5], v: r[6], a: r[7], img: r[8], t: r[9], year: r[10], ...(r[11] ? { how: r[11] } : {}), kind, source: kind === 'beauty' ? 'obf' : 'off' });
export function fromApi(p, code, kind) {
  const n = p.nutriments || {}, num = (k) => { const x = parseFloat(n[k + '_100g']); return Number.isFinite(x) ? Math.round(x * 1000) / 1000 : null; };
  let kcal = num('energy-kcal'); if (kcal === null && num('energy-kj') !== null) kcal = Math.round(num('energy-kj') / 4.184);
  const v = [kcal, num('fat'), num('saturated-fat'), num('sugars'), num('fiber'), num('proteins'), num('salt')];
  const name = tidy(p.product_name), cats = p.categories_tags || [], im = (p.image_front_small_url || '').match(/\/(front_\w+\.\d+)\.\d+\.jpg/)?.[1] || '';
  const base = { code, name, brand: tidy(p.brands).split(',')[0].trim(), qty: p.quantity || '', img: im, t: realText(tidy(p.ingredients_text)), year: p.last_modified_t ? new Date(p.last_modified_t * 1000).getUTCFullYear() : 0, kind, live: true };
  if (kind === 'beauty') return { ...base, type: 'c', cat: classifyBeauty(cats, name), v: null, a: [], source: 'obf' };
  return { ...base, ...classify({ cats, name, qty: base.qty, v, brand: base.brand }), v, a: addMissing((p.additives_tags || []).map((x) => x.replace('en:', '')), base.t, additives), source: 'off' };
}
const FIELDS = 'product_name,brands,quantity,categories_tags,ingredients_text,additives_tags,nutriments,image_front_small_url,last_modified_t';
const api = async (host, code, kind, ms) => { const r = await json(`${host}/api/v2/product/${code}.json?fields=${FIELDS}`, ms); return r?.status === 1 && r.product ? fromApi(r.product, codeKey(code), kind) : null; };
/** Volunteers file many cosmetics as food too. Without a nutrition table such a product is the cosmetic. */
export function pick(food, beauty) {
  if (!food || !beauty) return food || beauty || null;
  if ((food.v || []).filter((x) => x !== null).length >= 4) return food;
  return beauty.t || !beauty.cat ? beauty : { ...beauty, t: food.t };
}
/** Looks in: products saved on this phone, our copy, then the live open databases. Throws Offline when it cannot know. */
export async function lookup(raw) {
  const code = codeKey(raw), own = await getMine(code); if (own) return own;
  const res = await Promise.allSettled([data(`p/${shardOf(code)}.json`), data(`b/${(Number(code) % 256).toString(16)}.json`)]);
  const hit = (i, kind) => { const r = res[i].value?.find((x) => x[0] === code); return r ? fromRow(r, kind) : null; };
  const local = pick(hit(0, 'food'), hit(1, 'beauty'));
  // Ours is a copy. When it has too little for a score, see whether someone filled the product in since.
  if (local && (local.kind === 'beauty' ? !local.t : !local.v || local.v.some((x, i) => x === null && i !== 4))) { const b = local.kind === 'beauty', now = await api(b ? BEAUTY_API : FOOD_API, String(raw).replace(/\D/g, '').padStart(code.length <= 8 ? 8 : 13, '0'), local.kind, 4000).catch(() => null); if (now && (b ? now.t : now.v)) return { ...now, name: now.name || local.name, img: now.img || local.img }; }
  if (local) return local;
  const full = String(raw).replace(/\D/g, '').padStart(code.length <= 8 ? 8 : 13, '0');
  const live = await Promise.allSettled([api(FOOD_API, full, 'food'), api(BEAUTY_API, full, 'beauty')]);
  const found = pick(live[0].value, live[1].value); if (found) return found;
  if ([...res, ...live].some((x) => x.status === 'rejected')) throw new Offline(code);
  return null;
}
export async function score(p) { if (p.kind === 'beauty') { const c = await cosmetics(); return scoreCosmetic(p.t, c.rules, c.known); } return scoreFood(p, additives); }
const row = (kind) => (e) => ({ code: e[0], name: e[1], brand: e[2], score: e[3], cat: e[4], img: e[5], kind });
export function rank(list, q) {
  const qs = tokens(q); if (!qs.length) return [];
  return list.map((p) => { const n = tokens(p.name), all = [...n, ...tokens(p.brand)]; let s = 0; for (const t of qs) { if (all.includes(t)) s += 3; else if (all.some((x) => x.startsWith(t))) s += 1; else return null; } if (fold(p.name).startsWith(fold(q).trim())) s += 2; return [s - n.length * 0.15 + (p.img ? 0.3 : 0) + (p.score !== null ? 0.3 : 0), p]; })
    .filter(Boolean).sort((a, b) => b[0] - a[0]).map((x) => x[1]);
}
export async function search(q, cc, kind = 'food') {
  const ts = tokens(q).filter((t) => t.length > 2 && !/^\d+$/.test(t)).sort((a, b) => b.length - a.length); if (!ts.length) return [];
  if (kind === 'beauty') return rank(((await data(`bl/${cc}.json`)) || []).map(row('beauty')), q).slice(0, 60);
  const get = (k) => data(`s/${cc}/${hash(k).toString(36)}.json`), t = ts[0], a = await get(prefix(t)); if (!a) return [];
  let list = a.e; if (a.split) { const d = await get('+' + t.slice(0, 5)); if (d) list = [...d.e, ...list]; }
  const seen = new Set(); return rank(list.filter((e) => !seen.has(e[0]) && seen.add(e[0])).map(row('food')), q).slice(0, 60);
}
export const category = async (cc, cat) => ((await data(`c/${cc}/${cat}.json`)) || []).map(row('food'));
export const beautyShelf = async (cc, cat) => ((await data(`bl/${cc}.json`)) || []).map(row('beauty')).filter((x) => x.cat === cat).sort((a, b) => (b.score ?? -1) - (a.score ?? -1)).slice(0, 80);
export async function better(p, cc, s) {
  if (p.kind !== 'food' || !p.cat || s === null) return [];
  const mine = new Set(tokens(p.name)); const like = (x) => tokens(x.name).filter((t) => t.length > 3 && mine.has(t)).length;
  return (await category(cc, p.cat)).filter((x) => x.code !== p.code && x.score >= Math.max(40, s + 10) && (p.cat !== 'butter' || !/tahini|ταχινι|hummus/.test(fold(x.name)))).sort((a, b) => like(b) - like(a)).slice(0, 5);
}
