import { variants, near } from './inci.js';
const HEAD = /(?:ingredients?|ingr[eé]dients?|ingredi[eë]nten|inhaltsstoffe|bestandteile|sk[lł]adniki|sk[lł]ad|ingrediente|ingredienti|συστατικ[αά]|inci)\b(?:[^:：,\n]{0,40}[:：])?/gi;
// words that only come after the list
const JUNK = /INGR[EÉ]D|ORIGIN|AGRICULT|TRADEMARK|MADE IN|\bF\.? ?I\.? ?L\b|DISTRIB|WWW\.|NATURELLE|BIOLOGI|ORGANIC FARMING|\bGMBH\b/;
const lens = new WeakMap();
const byLen = (known) => { if (!lens.has(known)) { const m = new Map(); for (const k of known) if (k.length >= 6) { if (!m.has(k.length)) m.set(k.length, []); m.get(k.length).push(k); } lens.set(known, m); } return lens.get(known); };
const ci = (s) => s.replace(/\bC[1LI]?\s?[1LI]?\s?(\d{5})\b/g, 'CI $1');
/** The known name meant by one entry: as printed when it is known, or the only known name a single letter away. */
export function snap(name, known) {
  const c = ci(name), d = c.match(/^CI (\d{5})/); if (d) return known.has('CI ' + d[1]) ? 'CI ' + d[1] : null;
  if (variants(name).some((v) => known.has(v))) return name;
  if (name.length < 7) return null; const m = byLen(known), hit = [name.length - 1, name.length, name.length + 1].flatMap((n) => m.get(n) || []).filter((k) => near(name, k));
  return hit.length >= 1 && hit.every((h) => near(h, hit[0])) ? hit[0] : null;
}
const dist = (a, b, max) => { let p = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) { const q = [i]; let lo = i; for (let j = 1; j <= b.length; j++) { q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (q[j] < lo) lo = q[j]; } if (lo > max) return max + 1; p = q; } return p[b.length]; };
/** Could a blurred entry be one that costs points? Then the list is not safe to use. */
const matters = (s, watch) => watch.some((k) => { const max = Math.floor(k.length * 0.34); return Math.abs(k.length - s.length) <= max && dist(s, k, max) <= max; }) || /PAR[FPT]U?M|FRAGR|\d{5}|^.{0,4}$/.test(s);
/** Full list or null. Entries nobody knows stay as printed, but few of them, and none that resembles a restricted one. */
export function readInci(text, known, watch = []) {
  const t = String(text).replace(/[|]/g, 'l').replace(/[‘’`´]/g, "'").replace(/[!]/g, 'l').replace(/-\s*\n\s*/g, '- ').replace(/\s*\n\s*/g, ' ');
  let best = null;
  for (const h of t.matchAll(HEAD)) {
    const got = []; let strange = [], bad = false;
    for (const raw of t.slice(h.index + h[0].length).split(/,(?!\d)|(?<!\d),|[;•·●]|\.\s|\.$/).slice(0, 90)) {
      const s = raw.toUpperCase().replace(/[*°¹²³†®™\[\]]/g, '').replace(/\d+([.,]\d+)?\s*%/g, '').replace(/\s+/g, ' ').replace(/^[^A-Z0-9(]+|[^A-Z0-9)]+$/g, ''); if (s.length < 3) continue;
      if (JUNK.test(s)) break;
      const k = snap(s.replace(/- /g, '-'), known) || snap(s.replace(/- /g, ''), known);
      if (k) { if (strange.some((x) => x.length > 45 || matters(x, watch))) { bad = true; break; } got.push(...strange.map((x) => x.replace(/- /g, '')), k); strange = []; } else { strange.push(s); if (strange.length > 2) break; }
    }
    // what follows the last known name is the text after the list, unless it looks like one more ingredient that matters
    if (bad || strange.slice(0, 1).some((x) => x.length > 4 && watch.some((k) => { const max = Math.floor(k.length * 0.25), y = x.replace(/- /g, '').slice(0, k.length); return Math.abs(y.length - k.length) <= max && dist(y, k, max) <= max; }))) continue;
    // lost commas can glue the rest of the list into one long entry: that is a cut list, not the end of it
    const tail = strange.join(' ').replace(/- /g, '').slice(0, 260); if (watch.some((k) => tail.includes(k)) || (tail.slice(0, 90).match(/[A-Z]{3,}(?:ATE|OL|IDE|INE|ONE|OIL|ACID|EXTRACT)\b/g) || []).length >= 2) continue;
    const all = [...new Set(got)], ok = all.filter((x) => snap(x, known)).length; if (all.length >= 5 && ok / all.length >= 0.85 && (!best || all.length > best.length)) best = all;
  }
  return best ? best.join(', ') : null;
}
