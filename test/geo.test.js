import { describe, it, expect } from 'vitest';
import { guessCountry, langFor } from '../src/lib/geo.js';
import { scoreFood } from '../src/lib/score.js';
import { barPos } from '../src/ui/product.jsx';
const res = (x) => async () => ({ json: async () => x });
describe('first visit', () => {
  it('takes a supported country, else asks', async () => {
    expect(await guessCountry(res({ cc: 'NL' }))).toBe('NL'); expect(await guessCountry(res({ cc: null }))).toBe(null); expect(await guessCountry(res({ cc: 'US' }))).toBe(null);
    expect(await guessCountry(async () => { throw new Error('offline'); })).toBe(null);
  });
  it('language follows the country', () => { expect(langFor('GR', 'en')).toBe('el'); expect(langFor('NL', 'el')).toBe('nl'); expect(langFor('BE', 'fr')).toBe('fr'); expect(langFor('BE', 'el')).toBe('nl'); expect(langFor('UK', 'el')).toBe('en'); expect(langFor('DE', 'tr')).toBe('tr'); expect(langFor('NL', 'ar')).toBe('ar'); });
});
describe('scales', () => {
  const zone = (l) => Math.min(l.bar.stops.length, Math.floor((barPos(l.x, l.bar) / 100) * (l.bar.stops.length + 1) + 1e-9));
  it('the zone always matches the word next to it', () => {
    for (const type of ['', 'd']) for (let x = 0; x <= 60; x += 0.7) for (const l of scoreFood({ v: [500, 60, x, x / 2, null, 1, x / 20], a: [], t: 'x', type }, {}).lines || []) if (l.lvl) expect(['low', 'mid', 'high', 'high'][zone(l)], `${type}${l.k} ${l.x}`).toBe(l.lvl);
  });
  it('stays inside the scale', () => { const b = { stops: [5, 20], max: 30 }; expect(barPos(0, b)).toBe(0); expect(barPos(999, b)).toBe(100); });
});
it('picking another country in the profile brings its language', async () => { const fs = await import('node:fs'); expect(fs.readFileSync('src/ui/profile.jsx', 'utf8')).toContain('set({ cc: c, lang: langFor(c, lang)'); expect(langFor('DE', 'el')).toBe('de'); expect(langFor('GR', 'de')).toBe('el'); expect(langFor('BE', 'fr')).toBe('fr'); expect(langFor('DE', 'uk')).toBe('uk'); });
