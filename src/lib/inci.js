/** Splits a printed ingredient list and matches it against the EU rules. */
export function parseInci(text) {
  let t = String(text || '').replace(/_/g, '').replace(/\s+/g, ' ');
  const start = t.match(/(?:ingredients?|ingr[eé]dients?|ingredi[eë]nten|inhaltsstoffe|sk[lł]adniki|sk[lł]ad|ingrediente|συστατικ[αά])\s*(?:\([^)]*\))?\s*[:：]/i);
  if (start) t = t.slice(start.index + start[0].length);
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
  for (const v of [...out]) if (/[/\\]/.test(v)) out.push(...v.split(/\s*[/\\]\s*/).filter(Boolean));
  return [...new Set(out)];
}
export function matchInci(name, rules, known) {
  let hit = null, seen = false;
  const rank = { p: 5, a: 4, r: 3, k: 2, c: 1 };
  for (const v of variants(name)) {
    if (known.has(v)) seen = true;
    const r = Object.hasOwn(rules, v) ? rules[v] : null;
    if (r) { seen = true; if (!hit || rank[r[0]] > rank[hit[0]]) hit = r; }
  }
  return { name, known: seen, status: hit ? hit[0] : 'n', ref: hit?.[1], limit: hit?.[2], use: hit?.[3] };
}
