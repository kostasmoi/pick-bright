// Usage: node scripts/build-data.mjs <food.tsv.gz> <openbeautyfacts jsonl.gz> <snapshot date>
import fs from 'node:fs'; import zlib from 'node:zlib'; import readline from 'node:readline'; import { spawn } from 'node:child_process';
import { shardOf, codeKey, tokens, prefix, hash, validBarcode } from '../src/lib/text.js';
import { classify, classifyBeauty } from '../src/lib/classify.js';
import { tidy, realName, realText, addMissing } from '../src/lib/tidy.js';
import { scoreFood, scoreCosmetic } from '../src/lib/score.js';
const [food, beauty, date] = process.argv.slice(2), OUT = 'public/data';
const additives = JSON.parse(fs.readFileSync('src/rules/additives.json')), cos = JSON.parse(fs.readFileSync('src/rules/cosmetics.json')), known = new Set(cos.vocab);
const CC = { Greece: 'GR', Netherlands: 'NL', Belgium: 'BE', Germany: 'DE', Poland: 'PL', Romania: 'RO', 'United Kingdom': 'UK' };
const STOP = new Set('mit und der die das den van met een het de des du la le les et au aux of the and with for z ze w i na cu si din din al και με το τα του της απο για από'.split(' '));
const lines = (f) => readline.createInterface({ input: f.endsWith('.xz') ? spawn('xz', ['-dc', f], { stdio: ['ignore', 'pipe', 'inherit'] }).stdout : fs.createReadStream(f).pipe(zlib.createGunzip()), crlfDelay: Infinity });
const clip = (s, n) => (s.length > n ? s.slice(0, n) : s), dir = (d) => fs.mkdirSync(d, { recursive: true });
fs.rmSync(OUT, { recursive: true, force: true });
// What the photos of the pack say (scripts/photo): fills gaps only, never replaces a full table or a typed list.
const table = async (f) => { const m = new Map(); if (fs.existsSync(f)) for await (const l of lines(f)) { const [k, ...r] = l.split('\t'); if (k) m.set(codeKey(k), r); } return m; };
const photoFood = await table('data-src/photo-food.tsv.xz'), photoInci = await table('data-src/photo-inci.tsv.xz'), sameFood = await table('data-src/same-food.tsv.xz'), estimated = await table('data-src/estimated.tsv.xz'), HOW = { p: 1, w: 2, y: 3 }, full = (v) => v.every((x, i) => i === 4 || x !== null), fromPhoto = { food: 0, beauty: 0, twin: 0, typical: 0 }, listedAsFood = new Map(); // ingredient lists of cosmetics that volunteers typed on the food side
// Codes of the cosmetics: many are filed as food too, and the app opens those as the cosmetic (see pick() in lookup.js).
const cosmeticCodes = new Set(); for await (const l of lines(beauty)) { const k = codeKey(JSON.parse(l).code); if (k) cosmeticCodes.add(k); }
const seen = new Set(), shards = new Map(), idx = {}, brandN = {}, lists = {}, stats = { read: 0, kept: 0, scored: 0, why: {}, type: {}, noCat: 0, byCountry: {}, bands: {} };
for (const c of Object.values(CC)) { idx[c] = []; brandN[c] = new Map(); lists[c] = {}; stats.byCountry[c] = 0; }
const push = (m, k, v) => { const a = m.get(k); if (a) a.push(v); else m.set(k, [v]); };
let H;
for await (const l of lines(food)) {
  const r = l.split('\t'); if (!H) { H = Object.fromEntries(r.map((x, i) => [x, i])); continue; }
  stats.read++; const g = (k) => tidy(r[H[k]]), n = (k) => (g(k) === '' ? null : Math.round(+g(k) * 1000) / 1000);
  const code = g('code'), named = realName(g('product_name')) || !realName(g('brands')) ? g('product_name') : '', name = clip(named || g('brands').split(',')[0], 90); if (!name || !validBarcode(code.padStart(13, '0'))) continue;
  let v = ['energy-kcal_100g', 'fat_100g', 'saturated-fat_100g', 'sugars_100g', 'fiber_100g', 'proteins_100g', 'salt_100g'].map(n);
  for (let i = 0; i < 7; i++) if (Number.isNaN(v[i])) v[i] = null; // products without a full table stay in, without a score
  const guess = estimated.get(codeKey(code))?.[0]; if (guess && classify({ cats: g('categories_en').split(','), name, qty: g('quantity'), v, brand: g('brands').split(',')[0] }).type !== 'w') { v = v.map((x, i) => (guess.includes(i) ? null : x)); stats.estimated = (stats.estimated || 0) + 1; } // worked out by Open Food Facts from the ingredients, not printed on the pack. Plain water needs no table: it is zero anyway.
  const ph = full(v) ? null : photoFood.get(codeKey(code)) || sameFood.get(codeKey(code)), typed = v, how = (ph && HOW[ph[7]]) || 0; if (ph) { v = ph.slice(0, 7).map((x, i) => (how > 1 && typed[i] !== null ? typed[i] : x === '' ? null : +x)); }
  const { type, cat } = classify({ cats: g('categories_en').split(','), name, qty: g('quantity'), v, brand: g('brands').split(',')[0] });
  const tags = g('additives_tags').split(',').filter(Boolean).map((x) => x.replace('en:', '')).filter((x, i, a) => !a.some((y) => y !== x && y.startsWith(x) && /^[ivx]+$/.test(y.slice(x.length))));
  const t = clip(realText(g('ingredients_text')), 1500), ads = addMissing(tags, g('ingredients_text'), additives), img = g('image_small_url').match(/\/(front_\w+\.\d+)\.\d+\.jpg/)?.[1] || '';
  const brand = named ? clip(g('brands').split(',')[0], 40) : '', key = codeKey(code);
  if (seen.has(key)) continue; seen.add(key); if (t && cosmeticCodes.has(key)) listedAsFood.set(key, t);
  push(shards, shardOf(key), [key, name, brand, clip(g('quantity'), 20), type, cat, v.some((x) => x !== null) ? v : null, ads, img, t, +(g('last_modified_datetime').slice(0, 4)) || 0, ...(how ? [how] : [])]);
  if (ph) fromPhoto[how === 3 ? 'typical' : how === 2 ? 'twin' : 'food']++; stats.kept++; const s = scoreFood({ v, a: ads, t, type, cat, name }, additives);
  stats.type[type || 'food'] = (stats.type[type || 'food'] || 0) + 1; if (!cat && !type) stats.noCat++;
  if (s.score === null) stats.why[s.why] = (stats.why[s.why] || 0) + 1; else { stats.scored++; stats.bands[s.band] = (stats.bands[s.band] || 0) + 1; }
  if (cosmeticCodes.has(key) && v.filter((x) => x !== null).length < 4) continue;
  for (const c of g('countries_en').split(',')) { const k = CC[c.trim()]; if (!k) continue; stats.byCountry[k]++; idx[k].push([key, name, brand, s.score, cat, img, t ? 1 : 0]); if (brand) brandN[k].set(brand, (brandN[k].get(brand) || 0) + 1); }
}
dir(`${OUT}/p`); for (const [k, a] of shards) fs.writeFileSync(`${OUT}/p/${k}.json`, JSON.stringify(a)); shards.clear();
let files = 4096, big = 0;
for (const [c, all] of Object.entries(idx)) {
  dir(`${OUT}/s/${c}`); dir(`${OUT}/c/${c}`);
  const pop = (e) => (brandN[c].get(e[2]) || 0) + (e[5] ? 30 : 0) + (e[6] ? 20 : 0), P = new Map(all.map((e) => [e, pop(e)]));
  const top = (a, n) => (a.length > n ? [...a].sort((x, y) => P.get(y) - P.get(x)).slice(0, n) : a), row = (e) => e.slice(0, 6);
  const m3 = new Map(), byCat = new Map();
  for (const e of all) {
    const ts = tokens(e[1] + ' ' + e[2]).filter((t) => !STOP.has(t) && !/^\d+$/.test(t));
    for (const p of new Set(ts.map(prefix))) push(m3, p, [e, ts.filter((t) => t.startsWith(p))]);
    if (e[4] && e[3] !== null && e[5] && e[6] && e[1].length > 2) push(byCat, e[4], e);
  }
  const write = (k, o) => { const s = JSON.stringify(o); big = Math.max(big, s.length); fs.writeFileSync(`${OUT}/s/${c}/${k}.json`, s); files++; };
  const out = new Map(), add = (p, o) => push(out, hash(p).toString(36), o);
  for (const [p, a] of m3) {
    if (a.length <= 900) { add(p, { e: a.map((x) => row(x[0])) }); continue; }
    const deep = new Map(); for (const [e, ts] of a) for (const d of new Set(ts.map((t) => t.slice(0, 5)))) push(deep, d, e);
    add(p, { split: 1, e: top(a.map((x) => x[0]), 400).map(row) }); for (const [d, es] of deep) add('+' + d, { e: top(es, 1500).map(row) });
  }
  for (const [k, os] of out) write(k, { split: os.some((o) => o.split) ? 1 : 0, e: os.flatMap((o) => o.e) });
  const cats = {}; for (const [cat, a] of byCat) { if (a.length < 5) continue; cats[cat] = a.length; const good = a.filter((e) => e[3] >= 40); const score = (e) => e[3] + Math.min(25, 5 * Math.log2(1 + P.get(e) - 50)); fs.writeFileSync(`${OUT}/c/${c}/${cat}.json`, JSON.stringify((good.length >= 8 ? good : a).sort((x, y) => score(y) - score(x)).slice(0, 80).map(row))); files++; }
  lists[c] = cats;
}
// Cosmetics: few enough for one index file per country
const bs = new Map(), bi = Object.fromEntries(Object.values(CC).map((c) => [c, []])), b = { kept: 0, scored: 0, why: {}, bands: {}, prohibited: 0 };
const TAG = { 'en:greece': 'GR', 'en:netherlands': 'NL', 'en:belgium': 'BE', 'en:germany': 'DE', 'en:poland': 'PL', 'en:romania': 'RO', 'en:united-kingdom': 'UK' };
for await (const l of lines(beauty)) {
  const p = JSON.parse(l), pick = (k) => p[k] || Object.entries(p).find(([a, x]) => a.startsWith(k + '_') && !/debug|allergens|_with|_n$/.test(a) && typeof x === 'string' && x.length > 2)?.[1] || '';
  const named = tidy(pick('product_name')), maker = tidy(p.brands).split(',')[0].trim(), name = clip(named || maker, 90), typed = clip(tidy(pick('ingredients_text')), 3000), key = codeKey(p.code), seenOn = typed || listedAsFood.has(key) ? null : photoInci.get(key)?.[0], t = typed || listedAsFood.get(key) || seenOn || ''; if (!name || !key || key.length > 14) continue;
  const s = scoreCosmetic(t, cos.rules, known), brand = named ? clip(maker, 40) : '', cat = classifyBeauty(p.categories_tags || [], name);
  const im = p.images && Object.keys(p.images).find((k) => /^front_/.test(k)), img = im && p.images[im]?.rev ? `${im}.${p.images[im].rev}` : '';
  b.kept++; if (s.score === null) b.why[s.why] = (b.why[s.why] || 0) + 1; else { b.scored++; b.bands[s.band] = (b.bands[s.band] || 0) + 1; if (s.lines.some((x) => x.k === 'prohibited')) b.prohibited++; }
  push(bs, (Number(key) % 256).toString(16), [key, name, brand, clip(String(p.quantity || ''), 20), 'c', cat, null, [], img, t, p.last_modified_t ? new Date(p.last_modified_t * 1000).getUTCFullYear() : 0, ...(seenOn ? [1] : [])]); if (seenOn) fromPhoto.beauty++;
  for (const tag of p.countries_tags || []) if (TAG[tag]) bi[TAG[tag]].push([key, name, brand, s.score, cat, img]);
}
const bcats = (a) => { const o = {}; for (const x of a) if (x[4]) o[x[4]] = (o[x[4]] || 0) + 1; return Object.fromEntries(Object.entries(o).filter(([, n]) => n >= 3)); };
dir(`${OUT}/b`); dir(`${OUT}/bl`); // apart from b/: the host ignores case, so BE.json and be.json would be one file
 for (const [k, a] of bs) fs.writeFileSync(`${OUT}/b/${k}.json`, JSON.stringify(a)); for (const [c, a] of Object.entries(bi)) fs.writeFileSync(`${OUT}/bl/${c}.json`, JSON.stringify(a));
fs.writeFileSync(`${OUT}/meta.json`, JSON.stringify({ date, foods: stats.kept, foodsScored: stats.scored, beauty: b.kept, countries: Object.fromEntries(Object.values(CC).map((c) => [c, { food: stats.byCountry[c], beauty: bi[c].length, cats: lists[c], bcats: bcats(bi[c]) }])) }));
console.log(JSON.stringify({ stats, b, fromPhoto, files, bigKB: big >> 10 }, null, 1));
if (stats.kept < 850000 || b.kept < 50000) throw new Error('Data looks incomplete, not publishing');
