import { fold } from './text.js';
const norm = (c) => fold(c).replace(/^[a-z]{2}:/, '').replace(/[^a-z0-9]+/g, ' ').trim();
// First match wins, so specific groups come before general ones.
export const CATS = [
  ['plantmilk', /plant based milk alternatives|\b(oat|soy|almond|rice|coconut)( based)? (drinks?|milks?)\b/],
  ['water', /\b(spring|mineral|drinking|table)? ?waters?\b(?! ice)/],
  ['energydrinks', /energy drinks?/], ['juice', /fruit juices|nectars|juices|smoothies/], ['icetea', /iced teas?|tea based beverages/],
  ['soda', /sodas|colas|carbonated drinks|soft drinks|lemonades?|sweetened beverages|fruit based beverages/],
  ['pizza', /pizzas/],
  ['soup', /soups|broths/],
  ['noodles', /noodles/],
  ['pasta', /pastas|pasta dishes/],
  ['desserts', /dairy desserts|puddings?|^desserts$|chocolate desserts/],
  ['icecream', /ice creams?|sorbets|frozen desserts/], ['yogurt', /yogh?urts?|fermented milk products with|skyr|kefir/], ['cheese', /cheeses?\b/], ['milk', /\bmilks\b/], ['butter', /butters?$|margarines|spreadable fats/],
  ['chocospread', /(cocoa|chocolate|hazelnut)s? (and hazelnuts )?spreads|pates a tartiner/], ['nutbutter', /(peanut|nut|almond) butters|nut spreads/], ['jam', /jams|marmalades|honeys|fruit preserves/],
  ['cerealbar', /cereal bars|protein bars|^bars$/], ['cereals', /breakfast cereals|mueslis|granolas|rolled oats|flakes|porridge/], ['biscuits', /biscuits|cookies/], ['cakes', /cakes|pastries|viennoiseries|croissants/],
  ['chocolate', /chocolates?\b|chocolate bars|bonbons/], ['candy', /candies|gummi|confectioneries|chewing gum/],
  ['crisps', /crisps|corn chips|tortilla chips|puffed|salty snacks|appetizers|popcorn/], ['nuts', /\bnuts\b|almonds|seeds|dried fruits/],
  ['rice', /\brices?\b|quinoa|couscous|bulgur/],
  ['bread', /breads|rusks|toasts|buns|wraps/], ['meatalt', /meat (alternatives|analogues)|tofu|falafel/], ['ham', /hams|sausages|salami|cured meats|prepared meats|bacon/], ['meat', /meats|poultr|chickens|beef|pork/], ['fish', /fishes|seafood|salmons|tunas|sardines/],
  ['hummus', /hummus|tzatziki|dips|salted spreads/], ['oil', /\boils\b/], ['ketchup', /ketchup|mayonnaises|mustards|salad dressings/], ['sauce', /sauces|condiments|pestos/],
  ['legumes', /legumes|beans|lentils|chickpeas|pulses/], ['vegetables', /vegetables/], ['fruits', /\bfruits\b/], ['meals', /meals|sandwiches|prepared salads/], 
];
// Labels that the general patterns above would put on the wrong shelf ("Peanut butters" is not butter, "Fish cakes" are not cake). '' = no shelf.
const EXACT = [
  ['', /^(coconut milks( and creams)?|coconut creams|plant based creams.*|cocoa and chocolate powders|instant chocolate powders|rice (flours|syrups|paper)|micellair water|baking.*)$/],
  ['fish', /fish ?cakes|shrimps|prawns|\btunas\b|tuna (flakes|chunks|steaks)|tonijn/], ['plantmilk', /mixed plant milks/], ['yogurt', /milk yogh?urts/],
  ['nutbutter', /(peanut|nut|almond|cashew|hazelnut|pistachio|cereal|legume)s? butters|tahini|oilseed purees/], ['jam', /chestnut spreads/],
  ['soup', /broth|bouillon/], ['sauce', /vinegars/], ['pasta', /rice (pasta|vermicelli)/], ['meatalt', /(vegetarian|vegan|plant based|tofu) .*(sausage|meat|ham|bacon|patties|burger)|sausages from tofu/],
  ['crisps', /(rice|corn|lentil|cereal|puffed|grain) (cakes|crackers)|puffed .* cakes|(rice|corn) cakes with/], ['vegetables', /\bfries\b(?<!chips and fries)|fried potatoes|green beans/],
  ['ham', /black puddings?|(pork|liver|meat|poultry|duck|goose|chicken) pates/], ['bread', /yorkshire puddings?/], ['cakes', /christmas puddings?|sponge puddings?|gingerbreads|cheesecakes/],
  ['soda', /tonic waters?|vitamin waters/], ['juice', /coconut waters/], ['candy', /jelly beans/], ['fruits', /applesauces|compotes|fruits puree/],
  ['cereals', /cereal clusters|cereals with (fruits|nuts)|chocolate cereals/], ['biscuits', /oats biscuits/], ['nuts', /(almond|coconut) flakes/], ['desserts', /mousses|fruits desserts|(fromages blancs|laitieres|milk drinks) .*fruits/],
  ['biscuits', /stuffed wafers|^wafers$/], ['cerealbar', /nut bars|energy bars|barres aux fruits/], ['meals', /pasta dishes|pastas in sauce|(meals|pies|wraps?) with|\bwraps\b.*(chicken|tuna)|chicken wraps|cottage pies|rice dishes|microwave meals/],
  ['pasta', /(ravioli|pasta).* with/], ['rice', /cereal grains|\bgroats\b|buckwheats?|spelts?$/], ['noodles', /noodles$(?<!soups with noodles)/],
];
// Broad labels: used only when no narrower one says where the product belongs.
const BROAD = /^(sweetened beverages|unsweetened beverages|artificially sweetened beverages|fruit based beverages|vegetables based foods|fruits and vegetables based foods|condiments|seeds|appetizers|salty snacks|meals|bars|desserts|frozen desserts|seafood|meats and their products|salted spreads|biscuits and cakes|pastries|confectioneries|legumes and their products|snacks|fermented dairy desserts|toasts|fruits|vegetables)$/;
const shelf = (x) => { const e = EXACT.find(([, re]) => re.test(x)); return e ? e[0] : CATS.find(([, re]) => has(re, x))?.[0] ?? null; };
const PLANT_MILK = /\b(oat|hafer\w*|haver\w*|avoine|soy|soya|soja\w*|almond|mandel\w*|amandel\w*|amande|rice|reis\w*|riz|coconut|kokos\w*|cashew)\b/, VEGGIE = /\b(vegan\w*|vegetar\w*|veggie|vegi|plant based|vegetal\w*|roslinn\w*|meat ?free|sans viande|tofu)\b/;
/** Numbers a product of this shelf always has, v = [kcal, fat, satfat, sugars, fibre, protein, salt]. One that differs is filed wrong, so it gets no shelf. */
const FITS = {
  oil: (v) => v[1] >= 60, butter: (v) => v[1] >= 15 && v[0] <= 920, chocolate: (v) => v[0] >= 350, chocospread: (v) => v[0] >= 230 && v[3] > 1 && v[6] < 1.5, nutbutter: (v) => v[1] >= 20,
  crisps: (v) => v[0] >= 300, biscuits: (v) => v[0] >= 330, cakes: (v) => v[0] >= 190, cerealbar: (v) => v[0] >= 230, nuts: (v) => v[0] >= 150, cereals: (v) => v[0] >= 60, bread: (v) => v[0] >= 170,
  pasta: (v) => v[0] >= 95, candy: (v) => v[0] >= 130, yogurt: (v) => v[0] <= 230 && v[6] < 1, milk: (v) => v[0] <= 130 && v[5] >= 1, meat: (v) => v[5] >= 7, ham: (v) => v[5] >= 5, fish: (v) => v[5] >= 5, cheese: (v) => v[0] >= 40,
  icecream: (v) => v[0] >= 20, fruits: (v) => v[0] <= 400 && v[1] < 25, vegetables: (v) => v[0] <= 400 && v[1] < 25, legumes: (v) => v[5] >= 1.2, jam: (v) => v[1] < 15 && v[3] >= 3, desserts: (v) => v[0] <= 450, soup: (v) => v[1] < 40,
  water: (v) => v[0] <= 5 && v[5] < 1, plantmilk: (v) => v[0] <= 120 && v[2] <= 4, pizza: (v) => v[0] >= 120 && v[0] <= 450, ketchup: (v) => v[5] < 15, sauce: () => true,
};
const DRINKS = new Set(['plantmilk', 'water', 'energydrinks', 'juice', 'icetea', 'soda', 'milk']);
const DRINK_NAME = /\b(cola|pepsi|fanta|sprite|limonade|lemonade|eistee|ice ?tea|ijsthee|\w*saft|sinaasappelsap|appelsap|sap|juice|nectar|nektar|jus d\w*|sok|suc de|energy drink|\w*schorle|smoothie)\b/;
const IN_JUICE = /\b(in|im|sur|op|with|w|au|en)\b.{0,25}(saft|juice|jus|sap|sok|suc)\b|whey|gum|candy|isola|protein|bubbles|sirup|syrup/;
const ALCO = /\b(beers?|wines?|spirits|liqueurs|vodkas?|whisk(e)?ys?|gins?|rums?|champagnes?|ciders?|alcoholic beverages|ouzo|tsipouro|brandies|aperitifs)\b/;
const ALCO_NAME = /\b(vodka|whisky|whiskey|ouzo|ουζο|τσιπουρο|κρασι|μπυρα|μπιρα|rotwein|weisswein|wodka|likor|liqueur|jenever|prosecco|sekt|piwo|wino|bere blonda|radler|pils|pilsener|pilsner)\b/;
const has = (re, s) => re.test(' ' + s + ' ') || re.test(s);
const greekSafe = (re, s) => s.split(/[^\p{L}\p{N}]+/u).some((w) => re.test(w));

const fit = (cat, v) => (cat && v && v.every((x, i) => x !== null || i === 4) && FITS[cat] && !FITS[cat](v) ? null : cat);

// Baby milk and baby food are often filed without saying so. Brands that make nothing else count too.
const BABY_BRAND = /^(aptamil|hipp|holle|bebivita|milupa|nutrilon|bebelac|almiron|nutribaby|beba|enfamil|novalac|sma|cow ?& ?gate|ella'?s kitchen|alete|babydream|bebiko|bobovita|olvarit|blédina|bledina|babybio)\b/;
const BABY_NAME = /anfangsmilch|folgemilch|babymilch|sauglings|kindermilch|babybrei|milchbrei ab|\binfant (milk|formula|cereal)|follow[ -]on milk|first infant|growing up milk|zuigelingen|opvolgmelk|babyvoeding|\blait (infantile?|nourrisson|de suite|1er age|2eme age|de croissance)|mleko (poczatkowe|nastepne|modyfikowane)|lapte (praf )?(de inceput|de continuare)|ab (dem )?\d+\.? monat|βρεφικ|\bprematil\b/;
/** Cow's milk by its numbers: [kcal, fat, satfat, sugars, fibre, protein, salt]. */
const MILKY = (v) => v && v[0] >= 28 && v[0] <= 75 && v[1] <= 4.6 && v[3] >= 3.8 && v[3] <= 5.6 && v[5] >= 2.8 && v[5] <= 4.6 && v[6] <= 0.25;
const MILK_NAME = /milch|\bmelk\b|\bmilks?\b|\blait\b|mleko|\blapte\b|milfina/, SOUR = /kefir|ayran|airan|\blassi\b|buttermil|karnemelk|maslanka|lait ribot/;
// Sold by the millilitre, but nobody drinks them.
const POURED = /oil|ol\b|olie|ελαι|sauce|saus|sos\b|so(ss|ß)e|σαλτσα|vinegar|essig|azijn|ξυδι|ξιδι|ice cream|eis\b|ijs\b|παγωτ|sirup|siroop|soup|suppe|soep|cream|sahne|room\b|κρεμα|ketchup|κετσαπ|mayo|μαγιονεζα|mustard|senf|mosterd|moutarde|musztarda|mustar\b|μουσταρδα|dressing|vinaigrette|marinad|honig|honey|honing|miel\b|μελι\b|pesto|aioli|tzatziki|hummus|apfelmus|appelmoes|applesauce|compote|\blol+(y|ies)\b|in (light )?(syrup|sirup|juice)|auf siroop|halves|halbe|halften|fruit ?cocktail|fruchtcocktail/;

export function classify({ cats = [], name = '', qty = '', v = null, brand = '' }) {
  const c = cats.filter((x) => !x.includes('/')).map(norm).filter(Boolean), all = c.join(' | ').replace(/liquid and powder/g, 'liquid'), n = fold(name);
  const free = /non alcoholic|alcohol free|alkoholfrei|alcoholvrij|0 0|bezalkoholow|fara alcool|χωρισ αλκοολ/.test(all + ' ' + n.replace(/[.,]/g, ' '));
  if (!free && (ALCO.test(all.replace(/non alcoholic beverages/g, '')) || (!c.length && (ALCO_NAME.test(n) || greekSafe(/^(ουζο|τσιπουρο|κρασι|μπυρα|μπιρα)$/, n))))) return { type: 'a', cat: null };
  if (/baby (foods|milks)|infant|from \d+ months|follow on/.test(all) || BABY_BRAND.test(fold(brand).trim()) || (/^gerber\b/.test(fold(brand).trim()) && !/fondue|kase|cheese|fromage|gruyere|half-half|toast/.test(n + all)) || BABY_NAME.test(n)) return { type: 'b', cat: null };
  if (/dietary supplements|bodybuilding supplements|food supplements|vitamins/.test(all) && !/\bbars\b/.test(all)) return { type: 's', cat: null };
  // Deepest category first: "Snacks | Sweet snacks | Dark chocolates" is chocolate.
  let cat = null;
  for (const broad of [false, true]) for (let i = c.length - 1; i >= 0 && cat === null; i--) if (BROAD.test(c[i]) === broad) cat = shelf(c[i]);
  cat ||= null;
  if (['chocolate', 'chocospread', 'biscuits'].includes(cat) && /breakfast cereals|mueslis/.test(all)) cat = 'cereals';
  // Without a category the name and the numbers together are enough for milk, soured milk and pure fat.
  const loose = !cat || cat === 'soda', sour = SOUR.test(n) || greekSafe(/^(κεφιρ|αριανι|αιρανι|ξινογαλα|ξυνογαλα)$/, n);
  if (loose && v && sour && v[0] <= 130 && v[5] >= 1) return { type: '', cat: fit('yogurt', v) };
  if (loose && MILKY(v) && (MILK_NAME.test(n) || greekSafe(/^γαλα$/, n)) && !PLANT_MILK.test(n)) return { type: 'd', cat: 'milk' };
  // Chocolate milk and milk coffee: milk with sugar added, also when nobody filed it under milk.
  if (loose && v && v[5] >= 2.7 && v[5] <= 6 && v[3] >= 3.8 && v[3] <= 20 && v[0] <= 130 && v[2] > 0 && !PLANT_MILK.test(n) && (/dairy drinks|milk drinks|milchmisch|milchgetrank|melkdrank|napoj mleczn|flavoured milks/.test(all) || (/(beverages|drinks|^$)/.test(all) && /mil[ck]h?\b|milch|melk\b|mleczny|chocomel|frijj|eiskaffee|kakao|milkshake|latte|cappuc/.test(n) && !/reis|rice|grie|pudding|dessert|porridge/.test(n)))) return { type: 'd', cat: 'milk' };
  if (!cat && v && v[1] >= 88) cat = /butter|ghee|schmalz|smalec|\blard\b|βουτυρ|boter/.test(n) ? 'butter' : 'oil';
  if (cat === 'milk' && PLANT_MILK.test(n)) cat = 'plantmilk';
  if ((cat === 'ham' || cat === 'meat') && (VEGGIE.test(n) || /meat (alternatives|analogues)/.test(all))) cat = 'meatalt';
  if (c.some((x) => /energy drinks/.test(x))) cat = 'energydrinks';
  const mix = /\b(powders?|pulver|poeder|poudre|instant|syrups?|sirup|siroop|sirop|capsules?|ground coffees?|coffees?|tea bags|teas|coffee beans|dehydrated beverages|cocoa and its products|chocolate powders|mix voor)\b/.test(all + ' ' + n) && !/iced (teas?|coffees?)|ice tea|eistee|coffee drinks|milk based|ready to drink/.test(all + ' ' + n);
  const bev = /beverages|drinks|juices|waters|\bsodas\b/.test(all.replace(/[a-z ]*foods and beverages|beverages preparations|beverages and /g, ''));
  const named = (DRINK_NAME.test(n) || greekSafe(/^(χυμοσ|πορτοκαλαδα|λεμοναδα|αναψυκτικο)$/, n)) && !IN_JUICE.test(n);
  const liquid = /\d\s*(ml|cl|dl|l|lt|ltr|liter|litre|λ)\b/i.test(fold(qty));
  if ((DRINKS.has(cat) || bev || (!cat && DRINK_NAME.test(n))) && mix && cat !== 'water' && cat !== 'yogurt') return { type: 'p', cat: null };
  let drink = DRINKS.has(cat) || (bev && (!cat || cat === 'desserts' || cat === 'fruits')) || (!cat && named);
  if (!drink && !cat && liquid && !POURED.test(n)) drink = true;
  if (!drink && !cat && !c.length && v && !POURED.test(n)) { const [k, f, , s, , p, na] = v; if (s >= 2 && s <= 16 && f < 0.3 && p < 0.6 && na < 0.2 && k < 75 && Math.abs(k - 4 * s) < 6) drink = true; }
  // Powders, syrups and concentrates that nobody drinks as sold, and solid food filed as a drink.
  if (v && drink && cat !== 'water' && v[0] > 110 && v[3] !== null) return v[3] > 18 && !(v[1] > 3) ? { type: 'p', cat: null } : { type: '', cat: DRINKS.has(cat) ? null : fit(cat, v) };
  cat = fit(cat, v);
  // Bottled water nobody filed: the name says so and there is nothing in it.
  if (!cat && !c.length && /(mineral|quell|tafel|heil)wasser|(mineral|spring) water|(mineraal|bron)water|eau (minerale|de source)|woda (mineralna|zrodlana)|apa (minerala|plata)|(μεταλλικο|πηγαιο) νερο/.test(n) && !/aroma|geschmack|flavou?r|smaak|gout|smak|limon|lemon|zitron|citron/.test(n) && (!v || v.every((x) => !x || x <= 0.5))) return { type: 'w', cat: 'water' };
  if (cat === 'water') return { type: v && v[3] > 0.5 ? 'd' : 'w', cat: v && v[3] > 0.5 ? 'soda' : 'water' };
  return { type: drink ? 'd' : '', cat };
}
// Things for the house or the medicine chest, filed among the cosmetics.
const NOT_BODY = /toilet ?paper|toilettenpapier|toiletpapier|tissues|taschentucher|afwasmiddel|dish ?wash|spulmittel|allesreiniger|toiletreiniger|carpet|entkalker|laundry|waschmittel|wasmiddel|detergent|condoms?\b|kondome|ibuprofen|paracetamol|puzzle|einlegesohlen|medicine/;
const B = [
  ['toothpaste', /tooth|dentifrice|tandpasta|tanden|mondverzorging|mondwater|zahn|mundspul|mouthwash|\boral\b|listerine|colgate|sensodyne|elmex|aquafresh|οδοντοκρεμα|pasta do zebow/],
  ['nails', /\bnails?\b|nagel|vernis a ongles|manucure|βερνικι νυχιων/], ['mascara', /mascara|μασκαρα/], ['lipstick', /lip ?stick|lip ?gloss|rouges? a levres|lippenstift|lipliner|lip make|κραγιον/],
  ['makeup', /make ?up|foundation|concealer|eye ?liner|lidschatten|eye ?shadow|oogschaduw|kajal|\bblush\b|augenbrauen|wenkbrauw|\bbrow\b|\bpuder\b|bronzer|highlighter|μεικ/],
  ['sun', /\bsun\b(?!silk|flower)|sun ?(screen|cream|care|protect|milk)|suncare|solaire|sonnen|zonne(?!bloem)|after ?sun|αντηλιακ|\bspf ?[2-5]0/],
  ['deodorant', /deodor|\bdeo\w*|anti ?-?(per|trans)pir|αποσμητικ/], ['hands', /\bhands?\b|hand(creme|balsam|lotion|wash|seife|zeep)|\bmains\b|χεριων/],
  ['shampoo', /shampoo|shampooing|шампунь|σαμπουαν|szampon|conditioner|\bhairs?\b|\w*hair(spray|gel)?\b|\bhaar\w*|cheveux|coiffant|capillaire|spulung|\bstyling\b|\bcurls?\b|elnett|elvive|syoss|\btaft\b|schaumfestiger|włos|wlos|coloration|preference|\bolia\b|excellence creme|casting creme|μαλλι/],
  ['shower', /shower|douche|dusch|αφρολουτρ|body ?wash|bubble bath|\bbad\b|badschuim|gel de bano|\bbath\b/], ['soap', /soap|savon|zeep|seife|sapun|mydlo|σαπουν/],
  ['perfume', /eau de (toilette|parfum|cologne)|\bperfumes?\b|\w*parfum\b(?!frei)|\bcologne\b|aftershave|after ?shave|κολονια/],
  ['face', /\bface\b|facial|visage|serum|gesicht|gezicht|twarz|cleanser|reinigungs(gel|milch|tucher)|waschgel|micell|mizell|\btoner\b|moisturi[sz]er|tagescreme|nachtcreme|dagcreme|augen|\beyes?\b|hyaluron|retinol|anti ?-?(age|falten|wrinkle|rides)|revitalift|tuchmaske|lip ?balm|lippen|προσωπ/],
  ['body', /\bbody\b|corps|korper|lichaam|lotion|\bcreams?\b|creme|krem\b|crema\b|vaseline|balm|balsam|peeling|scrub|\bmilk\b|κρεμα/],
];
export const BCATS = B.map((x) => x[0]);
export const classifyBeauty = (cats, name) => { const s = fold(cats.join(' ').replace(/[-:]/g, ' ') + ' ' + name); return NOT_BODY.test(s) ? null : B.find(([, re]) => re.test(s))?.[0] || null; };
