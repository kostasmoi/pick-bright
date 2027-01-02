// Repairs what volunteers and photo readers left in the open data, before anything is shown or scored.
const ENT = { amp: '&', quot: '"', lt: '<', gt: '>', apos: "'", nbsp: ' ' };
export const tidy = (s) => String(s || '').replace(/&(amp;)+/gi, '&').replace(/&(amp|quot|lt|gt|apos|nbsp|#\d{2,5});/gi, (m, e) => (e[0] === '#' ? String.fromCharCode(+e.slice(1)) : ENT[e.toLowerCase()])).replace(/\s+/g, ' ').trim();
/** "unknown" and "n/a" are not ingredients. */
export const realText = (s) => (/^(unknown|n\/?a|none|\W*)$/i.test(s) ? '' : s);
/** A name is words, not a bare number, a row of question marks or stars. */
export const realName = (s) => /\p{L}/u.test(s) && !/\?{4,}/.test(s);
const SWEETENERS = [['e951', /aspartam|asp[aá]rtam|ασπαρτ[αά]μ/i], ['e950', /acesulf|ac[eé]sulf|ακεσουλφ/i], ['e955', /sucralo[sz]|sukralo[sz]|σουκραλ[οό]ζ/i], ['e954', /sac(c)?harin|sacharyn|zaharin[aă]?\b|ζαχαρ[ιί]νη/i], ['e952', /cyclam|cyklam|ciclam|κυκλαμ/i], ['e960', /steviol|stevia|stevi[oó]l|στ[εέ]βια/i]];
const NAMED = [...SWEETENERS, ['e338', /phosphoric acid|phosphors[aä]ure|fosforzuur|acide (ortho)?phosphorique|[aá]cido (orto)?fosf[oó]rico|kwas (orto)?fosforowy|acid (orto)?fosforic|φωσφορικ[οό] οξ[υύ]/i]];
const NO = /(ohne|frei von|sans|zonder|without|free from|no|bez|f[aă]r[aă]|χωρίς|χωρις)\s+[^,.;:]{0,25}$/i, VITAMIN = /vitamin\p{L}*\s*$/iu;
/** Additives written in the ingredient list that the database forgot to tag. */
export function addMissing(a, t, rules) {
  const out = [...a], has = (e) => out.some((x) => x === e || x.startsWith(e) || e.startsWith(x));
  if (!t) return out;
  for (const [e, re] of NAMED) { const m = re.exec(t); if (m && !has(e) && !NO.test(t.slice(0, m.index))) out.push(e); }
  for (const m of t.matchAll(/(?<![\p{L}\d])(?:E[ -]?|e)(\d{3,4})(?:\s?\(?([a-f])\)?(?![\p{L}\d]))?(?!\d)/gu)) { const e = 'e' + m[1], full = e + (m[2] || ''), k = rules[full] ? full : rules[e] ? e : null; if (k && !has(k) && !NO.test(t.slice(0, m.index)) && !VITAMIN.test(t.slice(0, m.index))) out.push(k); }
  return out;
}
/** A "zero" drink whose list names no sweetener was not copied in full, so it must not look perfect. */
export const cutShort = (p) => p.type === 'd' && !!p.t && p.v?.[3] !== null && p.v?.[3] < 1 && /\b(zero|light|diet|max|sugar ?free|sans sucres?|zuckerfrei|suikervrij)\b/i.test(p.name) && ['soda', 'energydrinks', 'icetea'].includes(p.cat) && !p.a.some((x) => /^e9[56]/.test(x));
