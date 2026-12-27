import { it, expect } from 'vitest'; import { plan } from '../src/lib/account.js';
const x = (code, at, o) => ({ list: 'scan', code, at, ...o });
it('the newer side wins, product by product', () => {
  const p = plan([x('1', 5), x('2', 9), x('3', 3)], [x('1', 5), x('2', 4), x('3', 8), x('4', 1)]);
  expect(p.up.map((i) => i.code)).toEqual(['2']); expect(p.down.map((i) => i.code)).toEqual(['3', '4']); });
it('a saved and a scanned product with one code are separate', () => { expect(plan([x('1', 5)], [x('1', 5, { list: 'fav' })]).down.length).toBe(1); });
