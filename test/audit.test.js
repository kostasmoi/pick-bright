// Cases found by the check of every product on 27 December 2026.
import { describe, it, expect } from 'vitest'; import fs from 'node:fs';
import { classify, classifyBeauty } from '../src/lib/classify.js'; import { tidy, realName, addMissing } from '../src/lib/tidy.js'; import { scoreFood, implausible } from '../src/lib/score.js';
const add = JSON.parse(fs.readFileSync('src/rules/additives.json')), cat = (cats, o = {}) => classify({ cats: cats.split(' > '), ...o }).cat;
describe('shelves', () => {
  it.each([
    ['Spreads > Fats > Peanut butters', 'nutbutter'], ['Dairies > Butters > Unsalted butters', 'butter'], ['Cereal butters > Tahini', 'nutbutter'], ['Seafood > Fish preparations > Fish cakes', 'fish'],
    ['Snacks > Puffed cereal cakes > Puffed rice cakes', 'crisps'], ['Snacks > Cakes > Chocolate cakes', 'cakes'], ['Seafood > Deep water pink shrimps', 'fish'], ['Beverages > Waters > Spring waters', 'water'],
    ['Plant-based foods > Seeds > Cereal grains > Rices', 'rice'], ['Plant-based foods > Cereal grains > Seeds', 'rice'], ['Snacks > Chocolate cereals', 'cereals'], ['Breakfast cereals > Chocolate wheat shells', 'cereals'], ['Sausages > Vegetarian sausages', 'meatalt'], ['Snacks > Jelly beans', 'candy'],
    ['Condiments > Sauces > Applesauces', 'fruits'], ['Spreads > fr:pates-a-tartiner', 'chocospread'], ['Beverages > Waters > Sweetened beverages > Tonic water', 'soda'], ['Pizzas > Tuna pizzas', 'pizza'], ['Coconut milks and creams > Coconut milks', null],
  ])('%s', (c, want) => expect(cat(c)).toBe(want));
  it('leaves off the shelf what its own numbers contradict', () => {
    expect(cat('Olive oils', { v: [439, 11, 1.6, 3, 3, 10, 1.5] })).toBe(null); expect(cat('Olive oils', { v: [820, 91, 13, 0, 0, 0, 0] })).toBe('oil');
    expect(classify({ cats: ['Sodas'], v: [484, 19, 8.8, 38, 1, 5, 0.9] })).toEqual({ type: '', cat: null }); expect(classify({ cats: ['Iced teas'], v: [383, 0, 0, 95, 0, 0, 0] })).toEqual({ type: 'p', cat: null }); expect(classify({ cats: ['Colas'], v: [42, 0, 0, 10.6, 0, 0, 0] })).toEqual({ type: 'd', cat: 'soda' });
  });
  it('knows plant drinks and meat-free food by name', () => { expect(cat('Milks', { name: 'Hafermilch Barista' })).toBe('plantmilk'); expect(cat('Sausages', { name: 'Vegane Bratwurst' })).toBe('meatalt'); expect(cat('Sausages', { name: 'Bratwurst' })).toBe('ham'); });
  it('scores protein bars, not capsules', () => { expect(classify({ cats: ['Bars', 'Dietary supplements', 'Protein bars'] })).toEqual({ type: '', cat: 'cerealbar' }); expect(classify({ cats: ['Dietary supplements'] }).type).toBe('s'); });
  it.each([['Haarspray Classic', 'shampoo'], ['Elmex Kariesschutz', 'toothpaste'], ['Floral body lotion', 'body'], ['Nivea Deospray', 'deodorant'], ['Toilettenpapier sensitive', null], ['NIVEA Q10 Tagescreme', 'face'], ['Kajal Contour', 'makeup'], ['Match Foundation SPF 20', 'makeup'], ['Kids Spray SPF50+', 'sun'], ['Handseife', 'hands'], ['Sunsilk Conditioner', 'shampoo']])('cosmetic %s', (n, want) => expect(classifyBeauty([], n)).toBe(want));
});
describe('texts', () => {
  it('repairs the signs', () => { expect(tidy('Traube &amp; Kirsche &quot;Bio&quot;')).toBe('Traube & Kirsche "Bio"'); expect(tidy('&amp;quot;x')).toBe('"x'); expect([realName('4000177158210'), realName('???? ??'), realName("M&M's"), realName('γάλα')]).toEqual([false, false, true, true]); });
  it('counts sweeteners and E numbers the database missed', () => {
    expect(addMissing(['e150d'], 'apa, indulcitori: ciclamati, acesulfam-k si aspartam', add)).toEqual(['e150d', 'e951', 'e950', 'e952']);
    expect(addMissing([], 'zucker, ohne Aspartam', add)).toEqual([]); expect(addMissing([], 'salt, E 250, colour (E150c), Vitamin E 300', add)).toEqual(['e250', 'e150c']); expect(addMissing(['e322i'], 'E322', add)).toEqual(['e322i']); expect(addMissing([], 'thickener e407a, 100 e 330 ml', add)).toEqual(['e407a']);
  });
  it('does not call a badly copied zero drink perfect', () => { const v = [0.3, 0, 0, 0, null, 0, 0.02], s = (t, a) => scoreFood({ v, a, t, type: 'd', cat: 'soda', name: 'Coca-Cola Zero' }, add); expect(s('water', []).score).toBeLessThan(80); expect(s('water', []).partial).toBe(true); expect(s('water, aspartame', ['e951']).partial).toBe(false); });
  it('refuses impossible energy', () => { expect(implausible([866, 8.2, 2.2, 3.7, null, 8.3, 1.2], '')).toBe(true); expect(implausible([899, 99.9, 14, 0, 0, 0, 0], '')).toBe(false); expect(implausible([405, 0, 0, 100, 0, 0, 0], '')).toBe(false); });
});
it('no two data files differ only in case: the host would serve one of them for both', () => { const src = fs.readFileSync('scripts/build-data.mjs', 'utf8'); expect(src).toContain('${OUT}/bl/${c}.json'); expect(src).not.toContain('${OUT}/b/${c}.json'); });
it('plain fruit is food, not a drink, whatever its broad label says', () => { const cats = ['Plant-based foods and beverages', 'Plant-based foods', 'Fruit-based foods and beverages', 'Fruits and vegetables based foods', 'Fruits']; expect(classify({ cats, name: 'Bio Orangen', v: [45, 0.2, 0, 8, 2, 0.9, 0] })).toEqual({ type: '', cat: 'fruits' }); expect(classify({ cats: [...cats, 'Beverages', 'Fruit juices'], name: 'Orangensaft', v: [45, 0.2, 0, 9, 0, 0.7, 0] }).type).toBe('d'); });
