import { openDB } from 'idb';
let dbp; const db = () => (dbp ||= openDB('pickbright', 1, { upgrade(d) { d.createObjectStore('scans', { keyPath: 'id', autoIncrement: true }); d.createObjectStore('favs', { keyPath: 'code' }); d.createObjectStore('mine', { keyPath: 'code' }); } }));
const safe = (f, d) => f().catch((e) => { console.warn('store', e); return d; });
export const addScan = (x) => safe(async () => (await db()).add('scans', { ...x, at: Date.now() }));
export const scans = () => safe(async () => (await (await db()).getAll('scans')).reverse(), []);
export const favs = () => safe(async () => (await (await db()).getAll('favs')).sort((a, b) => b.at - a.at), []);
export const isFav = (c) => safe(async () => !!(await (await db()).get('favs', c)), false);
export const toggleFav = (p) => safe(async () => { const d = await db(); if (await d.get('favs', p.code)) { await d.delete('favs', p.code); return false; } await d.put('favs', { ...p, at: Date.now() }); return true; }, false);
export const getMine = (c) => safe(async () => (await db()).get('mine', c));
export const mine = () => safe(async () => (await db()).getAll('mine'), []);
/** Unlike the others this one throws, because the person must know if saving failed. */
export const saveMine = async (p) => (await db()).put('mine', { ...p, at: Date.now() });
export const wipe = async () => { const d = await db(); await Promise.all(['scans', 'favs', 'mine'].map((s) => d.clear(s))); };
const K = 'pickbright.settings';
export const settings = () => { try { return JSON.parse(localStorage.getItem(K)) || {}; } catch { return {}; } };
export const saveSettings = (s) => { try { localStorage.setItem(K, JSON.stringify(s)); } catch { /* private mode: settings last for this visit */ } };
