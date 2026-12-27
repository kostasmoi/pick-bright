import { describe, it, expect } from 'vitest';
import { validBarcode, fold, tokens, codeKey, shardOf } from '../src/lib/text.js';
import { parseInci, matchInci } from '../src/lib/inci.js';
import { scoreFood, scoreCosmetic, implausible } from '../src/lib/score.js';
import { classify } from '../src/lib/classify.js';
import cos from '../src/rules/cosmetics.json'; import add from '../src/rules/additives.json';
const known = new Set(cos.vocab);
const food = (v, o = {}) => scoreFood({ v, a: [], t: 'x', ...o }, add);

describe('barcodes and text', () => {
  it('accepts real codes and rejects a misread digit', () => {
    expect(validBarcode('5449000000996')).toBe(true); expect(validBarcode('5449000000997')).toBe(false);
    expect(validBarcode('96385074')).toBe(true); expect(validBarcode('0000000000000')).toBe(false); expect(validBarcode('123')).toBe(false);
  });
  it('UPC and EAN forms of one code share a key', () => { expect(codeKey('0012345678905')).toBe(codeKey('012345678905')); expect(shardOf('0012345678905')).toBe(shardOf('012345678905')); });
  it('folds Greek, Polish, German, Romanian', () => { expect(fold('Γιαούρτι Άσπρος')).toBe('γιαουρτι ασπροσ'); expect(fold('Żółty Süß Brânză')).toBe('zolty suss branza'); expect(tokens('Φέτα Π.Ο.Π. 400g')).toContain('φετα'); });
});
describe('food score', () => {
  it('orders everyday products sensibly', () => {
    const water = food([0, 0, 0, 0, null, 0, 0.01], { type: 'w' }).score, cola = food([42, 0, 0, 10.6, null, 0, 0], { type: 'd', a: ['e150d', 'e338'] }).score;
    const yog = food([60, 1.5, 1, 4.7, null, 5, 0.1]).score, spread = food([539, 30.9, 10.6, 56.3, null, 6.3, 0.107]).score, sugar = food([400, 0, 0, 100, null, 0, 0]).score;
    const lentils = food([350, 1, 0.2, 2, 11, 25, 0.02]).score;
    expect(water).toBeGreaterThanOrEqual(99); expect(lentils).toBeGreaterThanOrEqual(90); expect(yog).toBeGreaterThanOrEqual(80);
    expect(cola).toBeLessThan(40); expect(spread).toBeLessThan(30); expect(sugar).toBeLessThan(35);
  });
  it('never guesses', () => {
    expect(food([42, 0, 0, null, null, 0, 0]).why).toBe('missing'); expect(food(null).why).toBe('missing');
    expect(food([100, 1, 5, 1, null, 1, 0]).why).toBe('implausible'); expect(food([10, 50, 5, 1, null, 1, 0]).why).toBe('implausible');
    expect(food([45, 0, 0, 0, null, 0, 0], { type: 'a' }).why).toBe('alcohol'); expect(food([0, 0, 0, 0, null, 0, 0]).why).toBe('implausible');
    expect(implausible([NaN, 0, 0, 0, null, 0, 0])).toBe(true);
  });
  it('says when ingredients are unknown', () => expect(food([60, 1.5, 1, 4.7, null, 5, 0.1], { t: '' }).partial).toBe(true));
  it('E171 and E250 cost points, E330 does not', () => {
    const b = food([200, 5, 1, 1, null, 10, 0.5]).score;
    expect(food([200, 5, 1, 1, null, 10, 0.5], { a: ['e330'] }).score).toBe(b); expect(food([200, 5, 1, 1, null, 10, 0.5], { a: ['e250'] }).score).toBeLessThan(b); expect(food([200, 5, 1, 1, null, 10, 0.5], { a: ['e171'] }).score).toBeLessThanOrEqual(b - 20);
  });
});
describe('classification and special cases', () => {
  const k = (o) => classify({ cats: [], ...o });
  it('tells drinks from food', () => {
    expect(k({ cats: ['Beverages', 'Sodas', 'Colas'] }).type).toBe('d'); expect(k({ name: 'Pepsi Max' }).type).toBe('d'); expect(k({ name: 'Χυμός πορτοκάλι' }).type).toBe('d');
    expect(k({ name: 'Orange Juice From Concentrate', cats: ['Beverages', 'Fruit juices'] })).toEqual({ type: 'd', cat: 'juice' });
    expect(k({ name: 'Thunfisch in eigenem Saft', cats: ['Seafood', 'Tunas'] }).type).toBe(''); expect(k({ name: 'Pineapple in Juice' }).type).toBe('');
    expect(k({ name: 'Olivenöl', qty: '500 ml' }).type).toBe('');
  });
  it('does not score mixes, alcohol, baby food', () => {
    expect(k({ name: 'Cola Sirup', qty: '500ml' }).type).toBe('p'); expect(k({ cats: ['Alcoholic beverages', 'Beers'] }).type).toBe('a'); expect(k({ name: 'Bier 0,0', cats: ['Beverages', 'Non-alcoholic beers'] }).type).toBe('d'); expect(k({ cats: ['Baby foods'] }).type).toBe('b');
  });
  it('works with online category tags too', () => { expect(k({ cats: ['en:beverages', 'en:sodas'] })).toEqual({ type: 'd', cat: 'soda' }); expect(k({ cats: ['en:dairies', 'en:chocolate-puddings'] }).cat).toBe('desserts'); });
  it('olive oil beats butter, plain milk beats chocolate milk, cola is poor', () => {
    const olive = food([824, 91.6, 13, 0, null, 0, 0], { cat: 'oil' }).score, butter = food([745, 82, 54, 0.6, null, 0.6, 0.02], { cat: 'butter' }).score; expect(olive).toBeGreaterThanOrEqual(75); expect(butter).toBeLessThan(50);
    const milk = food([64, 3.5, 2.3, 4.8, null, 3.3, 0.1], { type: 'd', cat: 'milk' }).score, choc = food([75, 1.5, 1, 11, null, 3.3, 0.1], { type: 'd', cat: 'milk' }).score; expect(milk).toBeGreaterThanOrEqual(80); expect(choc).toBeLessThan(65);
    expect(food([44, 0, 0, 10.9, null, 0, 0], { type: 'd', a: ['e150d'] }).band).toBe('poor');
  });
  it('level words agree with the points', () => { const l = food([44, 0, 0, 10.9, null, 0, 0], { type: 'd' }).lines[0]; expect(l.lvl).toBe('high'); });
  it('no ingredient list: never the top band', () => expect(food([60, 1, 0.5, 3, null, 5, 0.1], { t: '' }).score).toBeLessThanOrEqual(79));
});
describe('cosmetics', () => {
  it('splits lists without breaking 1,2-hexanediol', () => expect(parseInci('Ingredients: Aqua, 1,2-Hexanediol, Glycerin, Parfum (Fragrance).')).toEqual(['AQUA', '1,2-HEXANEDIOL', 'GLYCERIN', 'PARFUM (FRAGRANCE)']));
  it('never calls ordinary ingredients prohibited', () => {
    for (const n of ['ALCOHOL', 'ETHANOL', 'PHOSPHORIC ACID', 'NICOTINAMIDE', 'NIACINAMIDE', 'PETROLATUM', 'STYRENE/ACRYLATES COPOLYMER', 'CYCLOMETHICONE', 'SODIUM CHLORIDE', 'CONSTRUCTOR'])
      expect(matchInci(n, cos.rules, known).status, n).not.toBe('p');
  });
  it('flags lilial, HICC and TPO', () => { for (const n of ['BUTYLPHENYL METHYLPROPIONAL', 'HYDROXYISOHEXYL 3-CYCLOHEXENE CARBOXALDEHYDE', 'TRIMETHYLBENZOYL DIPHENYLPHOSPHINE OXIDE']) expect(matchInci(n, cos.rules, known).status).toBe('p'); });
  it('catches a one-letter typo in a banned name, not a different ingredient', () => { const m = (n) => matchInci(n, cos.rules, known).status; expect(m('BUTYPHENYL METHYLPROPIONAL')).toBe('p'); for (const n of ['CYCLOPENTASILOXANE', 'CYCLOHEXASILOXANE', 'PROPYLPARABEN', 'BUTYLPARABEN', 'BENZOPHENONE-3', 'TIETHANOLAMINE', 'FORMALDEHYDE / MELAMINE / TOSYLAMIDE COPOLYMER', 'TETRASODIUM EDTA']) expect(m(n), n).not.toBe('p'); });
  it('scores plain above perfumed above prohibited', () => {
    const s = (t) => scoreCosmetic(t, cos.rules, known).score;
    const plain = s('Aqua, Glycerin, Petrolatum'), perf = s('Aqua, Glycerin, Parfum, Linalool, Limonene, Citral'), ban = s('Aqua, Glycerin, Parfum, Butylphenyl Methylpropional');
    expect(plain).toBe(100); expect(perf).toBeLessThan(plain); expect(ban).toBeLessThanOrEqual(10);
  });
  it('refuses garbage text', () => { expect(scoreCosmetic('lorem, dsf kj, qwe rty, zzz', cos.rules, known).why).toBe('unreadable'); expect(scoreCosmetic('', cos.rules, known).why).toBe('missing'); });
});
import { pick } from '../src/lib/lookup.js';
it('a product filed as food and as cosmetic opens as what it is', () => {
  const b = { kind: 'beauty', cat: 'face', t: 'aqua' }, none = { kind: 'food', v: null, t: 'aqua, glycerin' }, meal = { kind: 'food', v: [500, 25, 15, 18, null, 8, 0.8], t: 'flour' };
  expect(pick(none, b)).toBe(b); expect(pick(meal, b)).toBe(meal); expect(pick(none, null)).toBe(none); expect(pick(null, b)).toBe(b); expect(pick(null, null)).toBe(null);
  expect(pick(none, { ...b, t: '' }).t).toBe('aqua, glycerin');
});
