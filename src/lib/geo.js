import { COUNTRIES } from './i18n.js';

/** Country code from the visitor's connection (answered by the CDN), or null when unknown, slow or offline. */
export async function guessCountry(get = fetch, ms = 2500) {
  try {
    const r = await get('/geo', { cache: 'no-store', signal: AbortSignal.timeout(ms) });
    const { cc } = await r.json();
    return COUNTRIES.some((c) => c[0] === cc) ? cc : null;
  } catch { return null; }
}
/** Languages no country of ours has as its own. A phone set to one says more than the connection does. */
const GUEST = ['tr', 'uk', 'ar', 'zh'];
/** The country's main language. With several (Belgium), the phone's own language if it is one of them. */
export const langFor = (cc, phone) => { if (GUEST.includes(phone)) return phone; const l = COUNTRIES.find((c) => c[0] === cc)[1].filter((x) => x !== 'en' || cc === 'UK'); return l.includes(phone) ? phone : l[0]; };
