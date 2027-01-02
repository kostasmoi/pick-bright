// Usage: node scripts/build-rules.mjs <annex dir> <additives.txt> <openbeautyfacts jsonl.gz>
import fs from 'node:fs'; import zlib from 'node:zlib'; import readline from 'node:readline';
import { parseInci, clean, variants } from '../src/lib/inci.js';
const [dir, addFile, beauty] = process.argv.slice(2);
function csv(file) {
  const s = fs.readFileSync(`${dir}/${file}`, 'utf8').replace(/^\uFEFF/, ''); const rows = []; let row = [], f = '', q = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (q) { if (c === '"') { if (s[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true; else if (c === ',') { row.push(f); f = ''; }
    else if (c === '\n') { row.push(f.replace(/\r$/, '')); rows.push(row); row = []; f = ''; } else f += c;
  }
  if (f || row.length) { row.push(f); rows.push(row); }
  for (const r of rows) r[0] = (r[0] || '').replace(/\s+/g, ''); // some references are printed "12 a"
  return rows.filter((r) => /^\d+[a-z]*$/i.test(r[0]));
}
const names = (s) => String(s || '').split(/\n|;|,(?!\d)|\s\/\s/).map(clean).filter((x) => x.length > 2 && !/^(AND|ITS|SALTS?|-|N\/A)$/.test(x));
const one = (s) => String(s || '').replace(/\s+/g, ' ').trim().slice(0, 260);
const R = Object.create(null), rank = { p: 5, a: 4, r: 3, k: 2, c: 1 };
const put = (n, v) => { if (!R[n] || rank[v[0]] > rank[R[n][0]]) R[n] = v; };
for (const r of csv('ra_IV.csv')) for (const n of names(r[2] + '\n' + r[14])) put(n, ['c', 'IV/' + r[0], one(r[7])]);
for (const r of csv('ra_V.csv')) for (const n of names(r[2] + '\n' + r[13])) put(n, ['k', 'V/' + r[0], one(r[6])]);
for (const r of csv('fo_III.csv')) {
  const allergen = /2023\/1545/.test(r[9]) || r[0] === '70' || /presence of the substances? (must|shall) be indicated/i.test(r[7]);
  for (const n of names(r[2] + '\n' + r[13])) if (!/^CI \d/.test(n) || !R[n]) put(n, [allergen ? 'a' : 'r', 'III/' + r[0], one(r[6]), one(r[5])]);
}
// Annex VI, allowed UV filters. Names only: the table itself could not be downloaded, so no limit or entry number is shown.
const UV = ['OCTOCRYLENE', 'BUTYL METHOXYDIBENZOYLMETHANE', 'ETHYLHEXYL METHOXYCINNAMATE', 'ISOAMYL P-METHOXYCINNAMATE', 'HOMOSALATE', 'ETHYLHEXYL SALICYLATE', 'BENZOPHENONE-3', 'BENZOPHENONE-4', 'BENZOPHENONE-5',
  'PHENYLBENZIMIDAZOLE SULFONIC ACID', 'TEREPHTHALYLIDENE DICAMPHOR SULFONIC ACID', 'ETHYLHEXYL TRIAZONE', 'DROMETRIZOLE TRISILOXANE', 'DIETHYLHEXYL BUTAMIDO TRIAZONE', 'BIS-ETHYLHEXYLOXYPHENOL METHOXYPHENYL TRIAZINE',
  'METHYLENE BIS-BENZOTRIAZOLYL TETRAMETHYLBUTYLPHENOL', 'DIETHYLAMINO HYDROXYBENZOYL HEXYL BENZOATE', 'DISODIUM PHENYL DIBENZIMIDAZOLE TETRASULFONATE', 'POLYSILICONE-15', 'ETHYLHEXYL DIMETHYL PABA', 'PEG-25 PABA', 'TRIS-BIPHENYL TRIAZINE', 'PHENYLENE BIS-DIPHENYLTRIAZINE', 'METHOXYPROPYLAMINO CYCLOHEXENYLIDENE ETHOXYETHYLCYANOACETATE'];
for (const n of UV) put(n, ['k', 'VI', '']);
put('CI 77891', ['c', 'IV/143', '']);
// Annex II is matched ONLY through this reviewed list. Automatic matching wrongly flagged
// ethanol, phosphoric acid, nicotinamide and others, which would be a false accusation.
const BANNED = {
  1666: ['BUTYLPHENYL METHYLPROPIONAL'], 1380: ['HYDROXYISOHEXYL 3-CYCLOHEXENE CARBOXALDEHYDE'], 1670: ['ZINC PYRITHIONE'], 369: ['SODIUM PYRITHIONE'],
  1385: ['QUATERNIUM-15'], 1374: ['ISOPROPYLPARABEN'], 1375: ['ISOBUTYLPARABEN'], 1376: ['PHENYLPARABEN'], 1377: ['BENZYLPARABEN'], 1378: ['PENTYLPARABEN'],
  1731: ['TRIMETHYLBENZOYL DIPHENYLPHOSPHINE OXIDE'], 1721: ['PENTASODIUM PENTETATE'], 1730: ['4-METHYLBENZYLIDENE CAMPHOR'], 335: ['CHOLECALCIFEROL', 'ERGOCALCIFEROL'],
  1396: ['SODIUM BORATE'], 1490: ['TRISODIUM NTA'], 1388: ['CYCLOTETRASILOXANE'], 1577: ['FORMALDEHYDE'], 411: ['DIETHANOLAMINE', 'DIISOPROPANOLAMINE'],
  372: ['MINOXIDIL'], 300: ['HYDROCORTISONE', 'PREDNISONE'], 420: ['COAL TAR'], 1371: ['PHYTONADIONE'], 1576: ['TETRAHYDROFURFURYL ALCOHOL'], 1703: ['BENZOPHENONE'],
  1725: ['STYRENE/ACRYLATES COPOLYMER (NANO)', 'SODIUM STYRENE/ACRYLATES COPOLYMER (NANO)'], 1727: ['COLLOIDAL SILVER (NANO)'], 1728: ['GOLD (NANO)', 'COLLOIDAL GOLD (NANO)'],
};
const inForce = new Set(csv('so_II.csv').map((r) => r[0]));
for (const [ref, list] of Object.entries(BANNED)) { if (!inForce.has(ref)) throw new Error('Annex II entry gone: ' + ref); for (const n of list) R[n] = ['p', 'II/' + ref]; }
R.METHYLISOTHIAZOLINONE = ['r', 'V/57', '0.0015 %', 'Rinse-off products only'];
R.METHYLCHLOROISOTHIAZOLINONE = ['r', 'V/39', '0.0015 % of a 3:1 mixture', 'Rinse-off products only'];
// V/59 is about the mixture of the two only. Plain citric acid has no limit.
delete R['CITRIC ACID']; delete R['SILVER CITRATE'];
// Fluoride against tooth decay (Annex III, oral products only): approved with a maximum, like a preservative, and no reason to lose points.
for (const [n, r] of Object.entries(R)) if (r[0] === 'r' && /FLUOR/.test(n) && /^Oral products/.test(r[3])) R[n] = ['k', ...r.slice(1)];
// Vocabulary: names seen on at least 3 different labels.
const count = new Map(); let labels = 0;
for await (const l of readline.createInterface({ input: fs.createReadStream(beauty).pipe(zlib.createGunzip()) })) {
  const p = JSON.parse(l); const t = p.ingredients_text || Object.entries(p).find(([k, v]) => k.startsWith('ingredients_text_') && !/debug|allergens/.test(k) && typeof v === 'string' && v.length > 3)?.[1];
  if (!t) continue; labels++;
  for (const n of new Set(parseInci(t).flatMap(variants))) if (n.length > 2) count.set(n, (count.get(n) || 0) + 1);
}
const vocab = [...count].filter(([n, c]) => c >= 3 && !/^\d+$/.test(n)).map(([n]) => n).sort();
// Additives
const A = {};
for (const b of fs.readFileSync(addFile, 'utf8').split(/\n\s*\n/)) {
  const e = b.match(/^en: *(E\d+[a-z]*(?:\([ivx]+\)|[ivx]+)?) *(?:, *([^,\n]+))?/im); if (!e) continue;
  const g = (k) => b.match(new RegExp(`^${k}:en: *(.*)$`, 'm'))?.[1]?.trim();
  const id = e[1].toLowerCase().replace(/[()]/g, ''), risk = g('efsa_evaluation_overexposure_risk');
  const nm = {}; for (const lg of ['el', 'nl', 'fr', 'de', 'en', 'pl', 'ro']) { const m = b.match(new RegExp(`^${lg}: *(.*)$`, 'm')); const n = m?.[1].split(',').map((x) => x.trim()).find((x) => x && !/^E ?\d+/i.test(x)); if (n) nm[lg] = n; }
  A[id] = { n: nm, ...(risk && { r: { 'en:high': 'h', 'en:moderate': 'm', 'en:no': 'n' }[risk] }), ...(g('efsa_evaluation_url') && { u: g('efsa_evaluation_url'), y: g('efsa_evaluation_date')?.slice(0, 4) }), ...(g('additives_classes') && { c: g('additives_classes').split(',')[0].trim().replace('en:', '') }) };
}
A.e171 = { ...A.e171, r: 'x', u: 'https://eur-lex.europa.eu/eli/reg/2022/63/oj', y: '2022' }; // no longer authorised in food
// Newer or more exact than the tags of Open Food Facts, which still show the state before these EFSA opinions.
for (const e of ['e200', 'e202']) A[e] = { ...A[e], r: 'n', u: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7009143', y: '2019' }; // limit raised from 3 to 11 mg/kg, not exceeded
for (const e of ['e507', 'e508', 'e509', 'e511']) A[e] = { ...A[e], r: 'n' }; // 2019: no safety concern at the reported uses
for (const e of ['e491', 'e492', 'e493', 'e494', 'e495']) A[e] = { ...A[e], r: 'n' }; // 2017: limit not exceeded in any group
A.e338 = { ...A.e338, c: 'acid' };
fs.writeFileSync('src/rules/cosmetics.json', JSON.stringify({ asOf: { III: '2026-11-04', II: '2025-05', IV: '2024-09-13', V: '2024-09-13' }, rules: R, vocab }));
fs.writeFileSync('src/rules/additives.json', JSON.stringify(A));
const by = {}; for (const v of Object.values(R)) by[v[0]] = (by[v[0]] || 0) + 1;
console.log({ rules: by, labels, vocab: vocab.length, additives: Object.keys(A).length, risk: Object.values(A).reduce((o, x) => (o[x.r || '-'] = (o[x.r || '-'] || 0) + 1, o), {}) });
const common = [...count].filter(([n]) => R[n]?.[0] === 'p').sort((a, b) => b[1] - a[1]).slice(0, 40); console.log('prohibited names seen on labels', common.map(([n, c]) => `${n}:${c}:${R[n][1]}`).join(' | '));
