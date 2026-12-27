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
const DRINKS = new Set(['plantmilk', 'water', 'energydrinks', 'juice', 'icetea', 'soda', 'milk']);
const DRINK_NAME = /\b(cola|pepsi|fanta|sprite|limonade|lemonade|eistee|ice ?tea|ijsthee|\w*saft|sinaasappelsap|appelsap|sap|juice|nectar|nektar|jus d\w*|sok|suc de|energy drink|\w*schorle|smoothie)\b/;
const IN_JUICE = /\b(in|im|sur|op|with|w|au|en)\b.{0,25}(saft|juice|jus|sap|sok|suc)\b|whey|gum|candy|isola|protein|bubbles|sirup|syrup/;
const ALCO = /\b(beers?|wines?|spirits|liqueurs|vodkas?|whisk(e)?ys?|gins?|rums?|champagnes?|ciders?|alcoholic beverages|ouzo|tsipouro|brandies|aperitifs)\b/;
const ALCO_NAME = /\b(vodka|whisky|whiskey|ouzo|ουζο|τσιπουρο|κρασι|μπυρα|μπιρα|rotwein|weisswein|wodka|likor|liqueur|jenever|prosecco|sekt|piwo|wino|bere blonda|radler|pils|pilsener|pilsner)\b/;
const has = (re, s) => re.test(' ' + s + ' ') || re.test(s);
const greekSafe = (re, s) => s.split(/[^\p{L}\p{N}]+/u).some((w) => re.test(w));

export function classify({ cats = [], name = '', qty = '', v = null }) {
  const c = cats.filter((x) => !x.includes('/')).map(norm).filter(Boolean), all = c.join(' | '), n = fold(name);
  const free = /non alcoholic|alcohol free|alkoholfrei|alcoholvrij|0 0|bezalkoholow|fara alcool|χωρισ αλκοολ/.test(all + ' ' + n.replace(/[.,]/g, ' '));
  if (!free && (ALCO.test(all.replace(/non alcoholic beverages/g, '')) || (!c.length && (ALCO_NAME.test(n) || greekSafe(/^(ουζο|τσιπουρο|κρασι|μπυρα|μπιρα)$/, n))))) return { type: 'a', cat: null };
  if (/baby (foods|milks)|infant|from \d+ months|follow on/.test(all)) return { type: 'b', cat: null };
  if (/dietary supplements|bodybuilding supplements|food supplements|vitamins/.test(all)) return { type: 's', cat: null };
  // Deepest category first: "Snacks | Sweet snacks | Dark chocolates" is chocolate.
  let cat = null;
  for (let i = c.length - 1; i >= 0 && !cat; i--) cat = CATS.find(([, re]) => has(re, c[i]))?.[0] || null;
  if (c.some((x) => /energy drinks/.test(x))) cat = 'energydrinks';
  const mix = /\b(powders?|pulver|poeder|poudre|instant|syrups?|sirup|siroop|sirop|capsules?|ground coffees?|coffees?|tea bags|teas|coffee beans|dehydrated beverages|cocoa and its products|chocolate powders|mix voor)\b/.test(all + ' ' + n) && !/iced (teas?|coffees?)|ice tea|eistee|coffee drinks|milk based|ready to drink/.test(all + ' ' + n);
  const bev = /beverages|drinks|juices|waters|\bsodas\b/.test(all.replace(/plant based foods and beverages|beverages preparations|beverages and /g, ''));
  const named = (DRINK_NAME.test(n) || greekSafe(/^(χυμοσ|πορτοκαλαδα|λεμοναδα|αναψυκτικο)$/, n)) && !IN_JUICE.test(n);
  const liquid = /\d\s*(ml|cl|dl|l|lt|ltr|liter|litre|λ)\b/i.test(fold(qty));
  if ((DRINKS.has(cat) || bev || (!cat && DRINK_NAME.test(n))) && mix && cat !== 'water' && cat !== 'yogurt') return { type: 'p', cat: null };
  let drink = DRINKS.has(cat) || (bev && (!cat || cat === 'desserts' || cat === 'fruits')) || (!cat && named);
  if (!drink && !cat && liquid && !/oil|ol\b|olie|ελαι|sauce|saus|sos\b|σαλτσα|vinegar|essig|azijn|ξυδι|ξιδι|ice cream|eis\b|ijs\b|παγωτ|sirup|siroop|soup|suppe|soep|cream|sahne|room\b|κρεμα/.test(n)) drink = true;
  if (!drink && !cat && !c.length && v) { const [k, f, , s, , p, na] = v; if (s >= 2 && s <= 16 && f < 0.3 && p < 0.6 && na < 0.2 && k < 75 && Math.abs(k - 4 * s) < 6) drink = true; }
  if (cat === 'water') return { type: v && v[3] > 0.5 ? 'd' : 'w', cat: v && v[3] > 0.5 ? 'soda' : 'water' };
  return { type: drink ? 'd' : '', cat };
}
const B = [
  ['toothpaste', /toothpaste|dentifrice|tandpasta|zahn(pasta|creme)|mouthwash|oral/], ['sun', /sun ?(screen|cream|care|protect)|solaire|sonnen|zonne|αντηλιακ/], ['shampoo', /shampoo|shampooing|σαμπουαν|conditioner|hair/], ['deodorant', /deodorant|deo\b|αποσμητικ/],
  ['shower', /shower|douche|dusch|αφρολουτρ|body wash/], ['soap', /soap|savon|zeep|seife|σαπουν/],
  ['mascara', /mascara|μασκαρα/], ['lipstick', /lipstick|lip ?gloss|rouges? a levres|lippenstift|κραγιον/], ['nails', /\bnails?\b|nagel|vernis a ongles|βερνικι νυχιων/], ['makeup', /make ?up|foundation|concealer|eye ?liner|μεικ/],
  ['perfume', /eau de (toilette|parfum|cologne)|\bperfumes\b|κολονια/], ['hands', /\bhands?\b|hand(creme|balsam|lotion)|\bmains\b|χεριων/], ['face', /face|facial|visage|serum|gesicht|gezicht|προσωπ/], ['body', /body|lotion|cream|creme|corps|κρεμα/],
];
export const BCATS = B.map((x) => x[0]);
export const classifyBeauty = (cats, name) => { const s = fold(cats.join(' ').replace(/[-:]/g, ' ') + ' ' + name); return B.find(([, re]) => re.test(s))?.[0] || null; };
