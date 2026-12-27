/** Splits a printed ingredient list and matches it against the EU rules. */
export function parseInci(text) {
  let t = String(text || '').replace(/_/g, '').replace(/\s+/g, ' ');
  const start = t.match(/(?:ingredients?|ingr[eé]dients?|ingredi[eë]nten|inhaltsstoffe|sk[lł]adniki|sk[lł]ad|ingrediente|συστατικ[αά])\s*(?:\([^)]*\))?\s*[:：]/i);
  if (start) t = t.slice(start.index + start[0].length);
  t = t.replace(/[([]?\s*F\s*\.?\s*I\s*\.?\s*L\s*\.?\s*(?:n\s*[°ºo]\s*)?[A-Z]?\s?\d[\w./-]*\s*[)\]]?/g, ''); // the maker's formula number is not an ingredient
  t = t.replace(/\[?\s*\+\s*\/\s*-\s*:?|may contain\s*:?|peut contenir\s*:?/gi, ', ');
  // commas inside chemical numbers (1,2-hexanediol) are not separators
  const parts = t.split(/,(?!\d)|(?<!\d),|[;•·●|\n]|\.\s|\.$/);
  return [...new Set(parts.map(clean).filter((x) => x.length > 1 && x.length < 90))];
}
export const clean = (s) =>
  s.toUpperCase().replace(/[*°¹²³†\[\]]/g, '').replace(/\d+([.,]\d+)?\s*%/g, '').replace(/\s+/g, ' ')
    .replace(/^[\s.:\-]+|[\s.:\-]+$/g, '').trim();
/** Names to try for one label entry: "AQUA / WATER (EAU)" -> three. */
export function variants(name) {
  const out = [name];
  const bare = name.replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim();
  if (bare && bare !== name) out.push(bare);
  for (const m of name.matchAll(/\(([^)]+)\)/g)) out.push(m[1].trim());
  for (const v of [...out]) if (/[/\\]/.test(v) && !/POLYMER/.test(v)) out.push(...v.split(/\s*[/\\]\s*/).filter(Boolean));
  return [...new Set(out)];
}
/** True when a and b differ by at most one letter (label typos such as BUTYPHENYL). */
export function near(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false; let i = 0; while (i < a.length && a[i] === b[i]) i++;
  const [x, y] = [a.slice(i), b.slice(i)]; return x === y || x.slice(1) === y.slice(1) || x.slice(1) === y || x === y.slice(1);
}
const bannedOf = new WeakMap();
const banned = (rules) => { if (!bannedOf.has(rules)) bannedOf.set(rules, Object.keys(rules).filter((k) => rules[k][0] === 'p' && k.length >= 14 && k !== 'DIETHANOLAMINE')); return bannedOf.get(rules); };
export function matchInci(name, rules, known) {
  let hit = null, seen = false;
  const rank = { p: 5, a: 4, r: 3, k: 2, c: 1 };
  for (const v of variants(name)) {
    if (known.has(v)) seen = true;
    const r = Object.hasOwn(rules, v) ? rules[v] : null;
    if (r) { seen = true; if (!hit || rank[r[0]] > rank[hit[0]]) hit = r; }
  }
  if (!hit && name.length >= 13) { const b = variants(name).map((v) => banned(rules).find((k) => near(v, k))).find(Boolean); if (b) { hit = rules[b]; seen = true; } }
  return { name, known: seen, status: hit ? hit[0] : 'n', ref: hit?.[1], limit: hit?.[2], use: hit?.[3] };
}
