import { fold } from './text.js';
// Words printed on EU nutrition tables, folded (no accents, final sigma as sigma).
const ROWS = [
  ['satfat', /κορεσμεν|verzadigd|satures|gesattigte|saturates|saturated|nasycone|saturati/], ['sugars', /σακχαρα|ζαχαρα|suikers|sucres|zucker|sugars|cukry|zaharuri/],
  ['fibre', /εδωδιμεσ ινεσ|φυτικεσ ινεσ|ινεσ|vezel|fibres|ballaststoffe|fibre|fiber|blonnik|fibre/], ['protein', /πρωτεϊν|πρωτειν|eiwit|proteines|eiweiss|eiweis|protein|bialko|proteine/],
  ['salt', /αλατι|zout|\bsel\b|salz|\bsalt\b|\bsol\b|\bsare\b/], ['fat', /λιπαρα|vetten|\bvet\b|matieres grasses|graisses|lipides|\bfett\b|\bfat\b|tluszcz|grasimi/],
];
const n = (s) => parseFloat(s.replace(',', '.'));
/** Reads the first (per 100 g/ml) column. Returns only what it is sure of; the person confirms the rest. */
export function parseNutrition(text) {
  const out = { kcal: null, fat: null, satfat: null, sugars: null, fibre: null, protein: null, salt: null };
  const lines = fold(text).split(/\n+/).map((l) => l.replace(/(\d)\s*([.,])\s*(\d)/g, '$1$2$3').replace(/\bo([.,]\d)/g, '0$1').replace(/<\s*/g, ''));
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (out.kcal === null) { const m = l.match(/(\d{1,3}(?:[.,]\d)?)\s*k?cal/); if (m && n(m[1]) <= 950) out.kcal = n(m[1]); else { const kj = l.match(/(\d{2,4})\s*kj/); if (kj && !/kcal/.test(l) && !/kcal/.test(lines[i + 1] || '')) out.kcal = Math.round(n(kj[1]) / 4.184); } }
    const hit = ROWS.filter(([, re]) => re.test(l)); if (!hit.length) continue;
    for (const [key, re] of hit) {
      if (out[key] !== null || (key === 'fat' && hit.some((h) => h[0] === 'satfat') && !/\d.*(κορεσμεν|verzadigd|satures|gesattigte|saturate|nasycone|saturati)/.test(l))) continue;
      const rest = l.slice(l.search(re)), m = rest.match(/(\d{1,3}(?:[.,]\d{1,3})?)\s*(g|γρ|r|gr|9)?(?![\d%])/) || (!/\d/.test(rest) && (lines[i + 1] || '').match(/^\s*(\d{1,3}(?:[.,]\d{1,3})?)\s*(g|γρ|gr)\b/));
      if (m && n(m[1]) <= 100) out[key] = n(m[1]);
    }
  }
  return out;
}
export function cutIngredients(text) {
  const t = text.replace(/\s*\n\s*/g, ' ').replace(/\s+/g, ' ').trim(), m = t.match(/(συστατικ[άα]|ingredi[eë]nt[a-z]*|ingr[eé]dients?|zutaten|inhaltsstoffe|sk[lł]adniki|ingrediente)\s*[:：.]?\s*/i);
  const s = m ? t.slice(m.index + m[0].length) : t; const end = s.search(/(διατροφικ|voedingswaarde|valeurs? nutrition|nährwert|nutrition (information|declaration)|wartość odżywcza|valori nutri|ανάλωση κατά|best before|ten minste houdbaar|mindestens haltbar)/i);
  return (end > 20 ? s.slice(0, end) : s).trim();
}
/** E-numbers printed on the label. */
export const findAdditives = (t) => [...new Set([...t.matchAll(/(?<![\p{L}\d])[EЕΕ]\s?-?(\d{3,4})\s?([a-z])?(?![\d\p{L}])/gu)].map((m) => 'e' + m[1] + (m[2] || '')))];
