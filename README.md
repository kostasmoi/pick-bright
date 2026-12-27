# PickBright
Scan food and cosmetics, get a 0-100 score with the reason. See `docs/design.md`.

- `npm test`, `npm run build`, `npm run preview`
- Rules: `node scripts/build-rules.mjs <annex dir> <additives.txt> <openbeautyfacts.jsonl.gz>`
- Data: `node scripts/build-data.mjs <food.tsv.gz> <openbeautyfacts.jsonl.gz> <date>` writes `public/data` (not in git, about 270 MB, 43,800 files). The packed inputs live in `data-src` (35 MB, made by `scripts/pack-data.py`)
- From a fresh copy: `npm ci`, then `node --max-old-space-size=6000 scripts/build-data.mjs data-src/food.tsv.xz data-src/beauty.jsonl.xz 2026-12-27`, then `npm run build`. Needs Node 22 and `xz`.
- Live: https://pickbright.netlify.app (Netlify project `pickbright`). Netlify runs the same build (`netlify.toml`); upload the source with `data-src`, not `dist`.

Data: Open Food Facts and Open Beauty Facts (ODbL), photos CC BY-SA. Annexes: CosIng exports taken from public GitHub copies because the official server timed out: III dated 4 Nov 2026, IV and V 13 Sep 2024, II names reviewed by hand against a list that includes Regulation (EU) 2025/877. Re-download from the official server before a public launch.

## Gaps filled from photos
Many products have photos of the nutrition table or the ingredient list that nobody typed in. `data-src/photo-food.tsv.xz` and `photo-inci.tsv.xz` hold what we read there; `build-data.mjs` uses them only where typed data is missing and marks the product (`readFromPhoto` in the app).

- Texts: the public `openfoodfacts-images` bucket already holds the recognised text of every photo. `scripts/photo/`: `extract.py` (full dump), `food_texts.py` and `beauty_texts.py` (download), `tables.py` and `merge.py` (read), all run in one working folder; `scripts/photo-inci.mjs` reads cosmetics lists.
- A table counts only when energy, fat, carbohydrate and protein add up, labels stand in their printed order and the 100 g column is certain. On 4,000 products not used for tuning it read 40% of the photos; nearly all differences from the typed values were errors or older recipes on the typed side.
- `public/data/bl/` is apart from `b/` because Netlify ignores case: `BE.json` and `be.json` were one file there.
