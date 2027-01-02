# Data files
Made from Open Food Facts and Open Beauty Facts, with values read from product photos and values worked out from similar products.

- These files, and the catalog `public/data` that is built from them, are a derivative database under the Open Database License (ODbL) 1.0: https://opendatacommons.org/licenses/odbl/1-0/ . Anyone may use, change and share them if they name the source and keep the same licence.
- Individual contents: Database Contents License 1.0. Product photos are not in this folder. They stay with Open Food Facts and Open Beauty Facts under CC BY-SA 3.0.
- Source: https://world.openfoodfacts.org and https://world.openbeautyfacts.org
- `estimated.tsv.xz`: products whose values in `food.tsv.xz` are partly estimates that Open Food Facts worked out from the ingredients. The second column lists which (0 energy, 1 fat, 2 saturated fat, 3 sugars, 4 fibre, 5 protein, 6 salt). `build-data.mjs` leaves those empty. Made on 2 January 2027 by comparing with the label fields of the full export.
