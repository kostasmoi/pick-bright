# PickBright
Scan food and cosmetics, get a 0-100 score with the reason. See `docs/design.md`.

- `npm test`, `npm run build`, `npm run preview`
- Rules: `node scripts/build-rules.mjs <annex dir> <additives.txt> <openbeautyfacts.jsonl.gz>`
- Data: `node scripts/build-data.mjs <food.tsv.gz> <openbeautyfacts.jsonl.gz> <date>` writes `public/data` (not in git, about 270 MB, 43,800 files). The packed inputs live in `data-src` (not in git, 35 MB, made by `scripts/pack-data.py`)
- From a backup: `npm ci`, then `node --max-old-space-size=6000 scripts/build-data.mjs data-src/food.tsv.xz data-src/beauty.jsonl.xz 2026-12-26`, then `npm run build`. Needs Node 22 and `xz`.
- Live: https://pickbright.netlify.app (Netlify project `pickbright`). Netlify runs the same build (`netlify.toml`); upload the source with `data-src`, not `dist`.

Data: Open Food Facts and Open Beauty Facts (ODbL), photos CC BY-SA. Annexes: CosIng exports taken from public GitHub copies because the official server timed out: III dated 4 Nov 2026, IV and V 13 Sep 2024, II names reviewed by hand against a list that includes Regulation (EU) 2025/877. Re-download from the official server before a public launch.
