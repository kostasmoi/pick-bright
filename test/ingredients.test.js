import { parseInci } from '../src/lib/inci.js';
import { describe, it, expect } from 'vitest';
import { solid, whiteEdge } from '../src/lib/cut.js';
import { tone, addDoes } from '../src/ui/product.jsx';
import { scoreCosmetic } from '../src/lib/score.js';
import cos from '../src/rules/cosmetics.json';
import fn from '../src/rules/functions.json';
import { translator } from '../src/lib/i18n.js';
const items = scoreCosmetic('Aqua, Glycerin, Sodium Laureth Sulfate, Parfum, Linalool, Phenoxyethanol, CI 19140, Butylphenyl Methylpropional, Xyzzyol', cos.rules, new Set(cos.vocab)).items;
const of = (n) => tone(items.find((x) => x.name.startsWith(n)))[0];
describe('ingredient colours', () => {
  it('follow the EU rules, and unknown is never green', () => { expect(of('AQUA')).toBe('excellent'); expect(of('LINALOOL')).toBe('fair'); expect(of('PARFUM')).toBe('fair'); expect(of('PHENOXY')).toBe('good'); expect(of('CI')).toBe('good'); expect(of('BUTYL')).toBe('bad'); expect(of('XYZ')).toBe('none'); });
  it('UV filters and long parabens are EU approved substances', () => { for (const n of ['OCTOCRYLENE', 'HOMOSALATE', 'PROPYLPARABEN', 'BUTYLPARABEN']) expect(cos.rules[n][0]).toBe('k'); });
  it('every function has a text', () => { const t = translator('el'); for (const g of new Set(Object.values(fn))) expect(t('f_' + g)).not.toBe('f_' + g); expect(addDoes('e150d', {})).toBe('colour'); expect(addDoes('e330', {})).toBe(''); });
});
describe('cut-out check', () => {
  const n = 100, mask = (f) => Float32Array.from({ length: n * n }, (_, i) => f(i % n, Math.floor(i / n)));
  it('takes a whole product, refuses holes and haze', () => {
    expect(solid(mask((x, y) => +(x > 25 && x < 75 && y > 5 && y < 95)), n)).toBe(true);
    expect(solid(mask((x, y) => +(x > 25 && x < 75 && y > 5 && y < 95 && !(x > 40 && x < 60 && y > 30 && y < 60))), n)).toBe(false);
    expect(solid(mask((x, y) => (x > 25 && x < 75 && y > 5 && y < 95 ? (y > 50 ? 0.5 : 1) : 0)), n)).toBe(false);
    expect(solid(mask((x, y) => +(x > 25 && x < 75 && y > 60 && y < 95)), n)).toBe(false);
  });
  it('sees a white edge', () => { expect(whiteEdge(new Uint8ClampedArray(400).fill(255), 10, 10)).toBe(1); expect(whiteEdge(new Uint8ClampedArray(400).fill(90), 10, 10)).toBe(0); });
});
it("a maker's formula number is not an ingredient", () => { for (const x of ['(F.I.L. Z280823/1)', 'FIL B12345/2', '(F.I.L. C1234/1).']) expect(parseInci('AQUA, GLYCERIN. ' + x).length, x).toBe(2); expect(parseInci('AQUA, FILAGO GERMANICA EXTRACT').length).toBe(2); });
