// One check for each thing the review of 2 January 2027 found.
import { describe, it, expect, vi } from 'vitest';
import { classify } from '../src/lib/classify.js'; import { scoreFood, scoreCosmetic } from '../src/lib/score.js';
import cos from '../src/rules/cosmetics.json'; import add from '../src/rules/additives.json';
const k = (o) => { const c = classify({ cats: [], ...o }); return c.type + '/' + (c.cat || ''); };
const MILK = [64, 3.5, 2.3, 4.8, 0, 3.3, 0.13];
describe('kinds of food', () => {
  it('fresh milk filed anywhere is milk, not a powder or a soda', () => { for (const cats of [[], ['Milks', 'Whole milks'], ['Milks (liquid and powder)', 'Milks']]) expect(k({ name: 'Frische Vollmilch', cats, v: MILK }), String(cats)).toBe('d/milk'); });
  it('bottled water nobody filed is water, a flavoured one is not', () => { expect(k({ name: 'Mineralwasser', v: [0, 0, 0, 0, 0, 0, 0] })).toBe('w/water'); expect(k({ name: 'Mineralwasser Zitrone', v: [18, 0, 0, 4.2, 0, 0, 0] })[0]).not.toBe('w'); });
  it('oil without a shelf is oil', () => expect(k({ name: 'Olivenöl', v: [824, 91.6, 14, 0, 0, 0, 0] })).toBe('/oil'));
  it('kefir and ayran are yogurt', () => { expect(k({ name: 'Kefir', v: [43, 1.5, 1.1, 4, null, 3.3, 0.1] })).toBe('/yogurt'); expect(k({ name: 'Αριάνι', v: [47, 1.6, 1.2, 4.7, null, 3.5, 0.1] })).toBe('/yogurt'); });
  it('sauce and fruit in syrup sold by the ml are not drinks', () => { for (const name of ['Tomato Ketchup', 'Caesar Dressing', 'Fruit cocktail in syrup', 'Appelmoes']) expect(k({ name, qty: '500 ml', v: [60, 0, 0, 14, 0.5, 0.3, 0.01] })[0], name).not.toBe('d'); });
  it('baby food gets no score, cheese of the same brand does', () => { expect(k({ name: 'Himbeer Keks', brand: 'Babydream' })).toBe('b/'); expect(k({ name: 'Bio Combiotik', brand: 'HiPP' })).toBe('b/'); expect(k({ name: 'Piure de mango', brand: 'Gerber' })).toBe('b/'); expect(k({ name: 'Gerber Fondue', brand: 'Gerber', v: [244, 16, 10, 0, null, 15, 1.3] })[0]).not.toBe('b'); });
});
describe('rules', () => {
  const cream = (t) => scoreCosmetic(t, cos.rules, new Set(cos.vocab)).score;
  it('citric acid costs nothing in a cream, a fragrance allergen does', () => { const base = cream('AQUA, GLYCERIN, CETEARYL ALCOHOL, PANTHENOL'); expect(base).toBeGreaterThan(80); expect(cream('AQUA, GLYCERIN, CETEARYL ALCOHOL, PANTHENOL, CITRIC ACID')).toBe(base); expect(cream('AQUA, GLYCERIN, CETEARYL ALCOHOL, PANTHENOL, LINALOOL')).toBeLessThan(base); });
  it('sorbate and sorbitan esters cost nothing, nitrite still does', () => { const f = (a) => scoreFood({ v: [200, 5, 1, 1, null, 10, 0.5], a, t: 'x' }, add).score; expect(f(['e202'])).toBe(f([])); expect(f(['e491'])).toBe(f([])); expect(f(['e250'])).toBeLessThan(f([])); });
  it('numbers that cannot be right give no score', () => { expect(scoreFood({ name: 'Coconut oil', v: [900, 100, 8, 0, 0, 0, 0], a: [], t: 'x', cat: 'oil' }, add).why).toBe('implausible');
    const cola = (t) => scoreFood({ name: 'Cherry cola', v: [0.04, 0, 0, 0, null, 0, 0.01], a: [], t, type: 'd', cat: 'soda' }, add); expect(cola('CARBONATED WATER, HIGH FRUCTOSE CORN SYRUP, COLOR').why).toBe('implausible'); expect(cola('Carbonated water, colour, sweeteners').score).toBeGreaterThan(50); });
});
describe('account', () => {
  it('does not say "deleted" when an old login could not reach the server', async () => {
    vi.stubGlobal('localStorage', { getItem: () => '{}', setItem() {}, removeItem() {} }); const { eraseRemote } = await import('../src/lib/account.js');
    await expect(eraseRemote()).rejects.toThrow('e_net'); vi.stubGlobal('localStorage', { getItem: () => null }); await expect(eraseRemote()).resolves.toBeUndefined(); vi.unstubAllGlobals(); });
});
