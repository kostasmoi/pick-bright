const EXTRA = { ł: 'l', ß: 'ss', œ: 'oe', æ: 'ae', ø: 'o', đ: 'd', ς: 'σ', ı: 'i', 'µ': 'μ' };
export const fold = (s) =>
  String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[łßœæøđςıµ]/g, (c) => EXTRA[c]);
export const tokens = (s) => [...new Set(fold(s).split(/[^\p{L}\p{N}]+/u).filter((t) => t.length > 1))];
export const prefix = (t) => t.slice(0, 3);
export function hash(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
export const SHARDS = 4096;
/** Barcode without leading zeros: the one key used everywhere. */
export const codeKey = (c) => String(c || '').replace(/\D/g, '').replace(/^0+/, '');
export const shardOf = (c) => (Number(codeKey(c)) % SHARDS).toString(16).padStart(3, '0');
export function validBarcode(raw) {
  const c = String(raw || '').replace(/\D/g, '');
  if (![8, 12, 13, 14].includes(c.length) || /^0+$/.test(c)) return false;
  const d = [...c.padStart(14, '0')].map(Number);
  const sum = d.slice(0, 13).reduce((a, x, i) => a + x * (i % 2 ? 1 : 3), 0);
  return (10 - (sum % 10)) % 10 === d[13];
}
