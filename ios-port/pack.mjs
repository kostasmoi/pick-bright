// 71,000 small files install slowly and take 700 MB on a phone. This joins each folder into one file of separately
// compressed parts plus a list of where each part starts. bundled.js reads one part at a time.
import fs from 'node:fs';
import path from 'node:path';
import { deflateRawSync } from 'node:zlib';
const D = process.argv[2] || 'dist/data';
let files = 0, bytes = 0;
const dirs = fs.readdirSync(D, { recursive: true, withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => path.join(d.parentPath, d.name));
for (const dir of dirs) {
  const names = fs.readdirSync(dir, { withFileTypes: true }).filter((f) => f.isFile() && f.name.endsWith('.json')).map((f) => f.name).sort();
  if (!names.length) continue;
  const list = {}, parts = []; let at = 0;
  for (const n of names) { const z = deflateRawSync(fs.readFileSync(path.join(dir, n)), { level: 9 }); list[n.slice(0, -5)] = [at, z.length]; parts.push(z); at += z.length; }
  const out = path.relative(D, dir).split(path.sep).join('-');
  fs.writeFileSync(path.join(D, out + '.bin'), Buffer.concat(parts)); fs.writeFileSync(path.join(D, out + '.list.json'), JSON.stringify(list));
  files += names.length; bytes += at;
}
for (const f of fs.readdirSync(D, { withFileTypes: true })) if (f.isDirectory()) fs.rmSync(path.join(D, f.name), { recursive: true });
if (files < 60000) throw new Error('Only ' + files + ' data files packed');
console.log(`packed ${files} files into ${Math.round(bytes / 1e6)} MB`);
