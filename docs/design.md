# Etiketa (working name): design and build plan, 27 Dec 2026

**Why:** a public app, similar in idea to GreenPoint, for GR, NL, BE, DE, PL, RO, UK. Pick a country, scan a barcode, see a score and the reason. This first version exists to be tried in shops and to measure how often products are found.

## Approved scope
- Opens from a link on a phone; no app store. Country then language on first run.
- Tabs: Food, Beauty, Scan, Search, Profile.
- Own 0-100 score with an explanation. No Nutri-Score, no Eco-Score.
- A lookup searches everything, never only the chosen country.
- Missing product: photograph the label, text is read on the phone, the person checks the numbers.
- Missing or implausible data gives "not enough data", never a guess.
- GR and NL first, BE next; the others are selectable and marked as trial.
- Out: skin analysis, community, subscriptions, accounts.

## Approaches considered
1. Static site with the product database split in small files (chosen): no server to run or pay for, fast, works on free hosting.
2. Database server: needed later for sharing user-added products; adds cost and personal-data duties now.
3. Native app: needs store accounts before anyone can test.

## Parts
- `scripts/build-rules.mjs`: official annexes and additive evaluations -> `src/rules/*.json`
- `scripts/build-data.mjs`: open data dumps -> `public/data/` (barcode shards, search buckets, better options)
- `src/lib/score.js`: scoring, shared by the build and the app
- `src/lib/text.js`, `inci.js`, `nutriparse.js`, `lookup.js`, `store.js`, `scanner.js`, `ocr.js`, `i18n.js`
- `src/ui/*.jsx`: screens

## Food score (method v1)
Start at 100. Take off points for sugars, saturated fat, salt and energy per 100 g/ml, scaled on the UK front-of-pack low/high thresholds (separate for drinks), and for additives where EFSA reported a risk of exceeding the safe intake. Fibre and protein give points back but never above 100. Water without sugar is 100. Alcohol, baby food and supplements are not scored.
## Cosmetics score (method v1)
Start at 100. Points off for fragrance allergens and for ingredients restricted by EU Regulation 1223/2009 Annex III. An Annex II (prohibited) match caps the score at 10 and asks the person to check the label. Labels show no amounts, so we never say a product breaks a limit. If under 60% of the names are recognised, no score.

## Review focus
- Misread barcode: checksum plus two equal reads. - Impossible nutrition values: no score. - Garbage OCR text: no score.
- Camera refused: type the number or pick a photo. - Offline or remote service down: say so, do not say "not found".
