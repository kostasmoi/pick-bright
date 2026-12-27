import fs from 'node:fs';
const cp = (a, b) => { fs.mkdirSync(b.replace(/\/[^/]*$/, ''), { recursive: true }); fs.copyFileSync(a, b); };
cp('node_modules/zxing-wasm/dist/reader/zxing_reader.wasm', 'public/wasm/zxing_reader.wasm'); cp('node_modules/tesseract.js/dist/worker.min.js', 'public/ocr/worker.min.js');
for (const f of fs.readdirSync('node_modules/tesseract.js-core').filter((f) => /^tesseract-core.*lstm.*\.(js|wasm)$/.test(f))) cp('node_modules/tesseract.js-core/' + f, 'public/ocr/core/' + f);
for (const l of ['ell', 'nld', 'fra', 'deu', 'eng', 'pol', 'ron']) cp(`node_modules/@tesseract.js-data/${l}/4.0.0_best_int/${l}.traineddata.gz`, `public/ocr/lang/${l}.traineddata.gz`);
