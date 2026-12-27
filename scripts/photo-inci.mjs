// Usage: node scripts/photo-inci.mjs <folder of code.txt> <out.tsv>
// Turns the text read from a photo of a cosmetic's label into an ingredient list, only when nearly every name on it is a known one.
import fs from 'node:fs'; import path from 'node:path'; import { readInci } from '../src/lib/inci-photo.js';
const cos = JSON.parse(fs.readFileSync('src/rules/cosmetics.json')), known = new Set([...cos.vocab, ...Object.keys(cos.rules)]), watch = Object.keys(cos.rules).filter((k) => 'arp'.includes(cos.rules[k][0]) && k.length > 5), [dir, out] = process.argv.slice(2);
const rows = []; let n = 0; for (const f of fs.readdirSync(dir)) if (f.endsWith('.txt')) { n++; const t = readInci(fs.readFileSync(path.join(dir, f), 'utf8'), known, watch); if (t) rows.push(path.basename(f, '.txt') + '\t' + t); }
fs.writeFileSync(out, rows.sort().join('\n') + '\n'); console.log(n, 'photos,', rows.length, 'lists');
