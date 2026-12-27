import { parseInci, matchInci } from './inci.js';

export const BANDS = [[80, 'excellent'], [60, 'good'], [40, 'fair'], [20, 'poor'], [0, 'bad']];
export const band = (s) => BANDS.find(([min]) => s >= min)[1];

/** Points lost, linear between [value, points] stops. */
const curve = (stops) => (x) => {
  if (x <= stops[0][0]) return stops[0][1];
  for (let i = 1; i < stops.length; i++) {
    const [x1, y1] = stops[i], [x0, y0] = stops[i - 1];
    if (x <= x1) return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
  }
  return stops.at(-1)[1];
};
// Anchored on the UK front-of-pack low and high limits (food per 100 g, drinks per 100 ml), see LIMITS.
const FOOD = {
  sugars: curve([[0, 0], [5, 5], [12, 18], [22.5, 34], [60, 55], [100, 73]]),
  satfat: curve([[0, 0], [1.5, 4], [5, 22], [15, 36], [50, 50]]),
  salt: curve([[0, 0], [0.3, 2], [0.9, 14], [1.5, 26], [3, 38], [10, 60], [40, 90]]),
  energy: curve([[0, 0], [150, 0], [400, 12], [900, 16]]),
};
const DRINK = {
  sugars: curve([[0, 0], [2.5, 15], [5, 35], [8, 52], [11.25, 72], [20, 90]]),
  satfat: curve([[0, 0], [0.75, 3], [2.5, 18], [10, 40]]),
  salt: curve([[0, 0], [0.3, 6], [0.75, 20], [3, 45]]),
  energy: curve([[0, 0], [20, 0], [80, 8]]),
};
// Pure fats: what matters is how much of the fat is saturated, in percent.
const fatQuality = curve([[0, 0], [10, 6], [20, 16], [35, 30], [60, 50], [100, 62]]);
const fibre = curve([[0, 0], [3, 3], [6, 8]]);
const protein = curve([[0, 0], [5, 2], [15, 4]]);
const SWEET = /^e(950|951|952|954|955|957|959|960[a-d]?|961|962|969)/;
export const LIMITS = {
  food: { sugars: [5, 22.5], satfat: [1.5, 5], salt: [0.3, 1.5], fat: [3, 17.5] },
  drink: { sugars: [2.5, 11.25], satfat: [0.75, 2.5], salt: [0.3, 0.75], fat: [1.5, 8.75] },
};
const num = (x) => typeof x === 'number' && Number.isFinite(x);

/** v = [kcal, fat, satfat, sugars, fibre|null, protein, salt] per 100 g/ml. */
export function implausible(v, type) {
  const [kcal, fat, sat, sug, fib, prot, salt] = v;
  if ([kcal, fat, sat, sug, prot, salt].some((x) => !num(x) || x < 0)) return true;
  if (kcal > 950 || fat > 100 || sug > 100 || prot > 100 || salt > 100) return true;
  if (sat > fat + 0.6 || fat + sug + prot + salt > 104) return true;
  if (9 * fat + 4 * prot + 4 * sug > kcal * 1.25 + 25) return true;
  if (kcal > 20 && fat + sug + prot === 0 && salt === 0 && type === 'd') return true;
  return type !== 'd' && type !== 'w' && kcal === 0 && fat + sug + prot + salt === 0;
}

/** type: '' food, 'd' drink, 'w' water, 'a' alcohol, 'b' baby food, 's' supplement, 'p' mixed with water at home */
export function scoreFood({ v, a, t, type = '', cat = null }, additiveRules) {
  if (type === 'a' || type === 'b' || type === 's' || type === 'p') return { score: null, why: { a: 'alcohol', b: 'baby', s: 'supplement', p: 'prepare' }[type] };
  if (!v || [0, 1, 2, 3, 5, 6].some((i) => !num(v[i]))) return { score: null, why: 'missing' };
  if (implausible(v, type)) return { score: null, why: 'implausible' };
  const drink = type === 'd' || type === 'w';
  // Milk is judged like other dairy food, except for sugar added on top of its own.
  const c = drink ? (cat === 'milk' ? { ...FOOD, sugars: DRINK.sugars } : DRINK) : FOOD, l = drink ? LIMITS.drink : LIMITS.food;
  const [kcal, fat, sat, sug, fib, prot, salt] = v;
  const pureFat = !drink && fat >= 60 && ['oil', 'butter', 'ketchup'].includes(cat);
  const lvl = (x, k) => (x <= l[k][0] ? 'low' : x <= l[k][1] ? 'mid' : 'high');
  const lines = [
    // Milk carries about 5 g of its own sugar (lactose), which is not counted.
    { k: 'sugars', x: sug, pts: -c.sugars(cat === 'milk' && drink ? Math.max(0, sug - 5) : sug), lvl: lvl(sug, 'sugars') },
    { k: 'satfat', x: sat, pts: -(pureFat ? fatQuality((100 * sat) / fat) : c.satfat(sat)), lvl: lvl(sat, 'satfat') },
    { k: 'salt', x: salt, pts: -c.salt(salt), lvl: lvl(salt, 'salt') },
    { k: 'energy', x: kcal, pts: pureFat ? -8 : -c.energy(kcal) },
  ];
  if (num(fib)) lines.push({ k: 'fibre', x: fib, pts: drink ? 0 : fibre(fib) });
  lines.push({ k: 'protein', x: prot, pts: drink ? 0 : protein(prot) });
  const additives = (a || []).map((e) => ({ e, ...(additiveRules[e] || {}) }));
  const raw = additives.reduce((s, x) => s + (x.r === 'x' ? 25 : x.r === 'h' ? 9 : x.r === 'm' ? 5 : 0), 0);
  if (raw) lines.push({ k: 'additives', x: additives.filter((x) => x.r && x.r !== 'n').length, pts: -Math.min(25, raw) });
  const sweet = additives.filter((x) => SWEET.test(x.e)).length;
  if (sweet) lines.push({ k: 'sweeteners', x: sweet, pts: -12 });
  const sum = 100 + lines.reduce((s, x) => s + x.pts, 0);
  let score = Math.round(Math.max(0, Math.min(100, sum)));
  // Without an ingredient list we cannot see additives or sweeteners, so the top band stays closed.
  const partial = !t && type !== 'w';
  if (partial) score = Math.min(score, 79);
  return { score, band: band(score), lines, additives, partial };
}

export function scoreCosmetic(text, rules, known) {
  const names = parseInci(text);
  if (names.length < 3) return { score: null, why: 'missing' };
  const items = names.map((n) => matchInci(n, rules, known));
  const recognised = items.filter((x) => x.known).length / items.length;
  if (recognised < 0.6) return { score: null, why: 'unreadable', items };
  const n = (s) => items.filter((x) => x.status === s).length;
  const perfume = items.some((x) => /^(PARFUM|FRAGRANCE|PERFUME|AROMA)\b/.test(x.name) || /\b(PARFUM|FRAGRANCE)\b/.test(x.name));
  const lines = [
    { k: 'allergens', x: n('a'), pts: -Math.min(30, n('a') * 6) },
    { k: 'perfume', x: perfume ? 1 : 0, pts: perfume ? -6 : 0 },
    { k: 'restricted', x: n('r'), pts: -Math.min(24, n('r') * 6) },
  ].filter((x) => x.x);
  let score = 100 + lines.reduce((s, x) => s + x.pts, 0);
  if (n('p')) { lines.push({ k: 'prohibited', x: n('p'), pts: Math.min(0, 10 - score) }); score = Math.min(score, 10); }
  return { score, band: band(score), lines, items, recognised };
}
