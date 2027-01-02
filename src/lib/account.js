// Accounts are optional. Everything works without one; with one, scanned and saved products follow the person to another phone.
// The key below is the public one, made for use inside apps. Each person can only reach their own rows (row level security on `items`).
import { useEffect, useState } from 'preact/hooks';
import { localItems, applyItems, clearPersonal } from './store.js';
const HOST = 'https://nxotwdckwpihxgwfhjli.supabase.co', KEY = 'sb_publishable_2mnu565tr1J4opaloL_vvA_VDHYxKNB', TOKEN = 'sb-nxotwdckwpihxgwfhjli-auth-token', OWNER = 'pickbright.owner';
let clientP, user = null, recovery = false, failed = ''; const watchers = new Set(), tell = () => watchers.forEach((f) => f());
const client = () => (clientP ||= import('@supabase/supabase-js').then(({ createClient }) => {
  const c = createClient(HOST, KEY, { auth: { flowType: 'pkce' } });
  c.auth.onAuthStateChange((e, s) => { const was = user?.id; user = s?.user || null; if (e === 'PASSWORD_RECOVERY') recovery = true; tell(); if (user && user.id !== was) setTimeout(entered, 0); });
  return c;
}).catch((e) => { clientP = null; throw e; }));
const db = () => localStorage;
/** Starts the account code only for people who have an account, or who come back from a sign-in page or an email link. */
export function startAccount() {
  let has = false; try { has = !!db().getItem(TOKEN); } catch { return; }
  if (has || /[?&](code|error)=/.test(location.search)) client().catch((e) => console.warn('account', e));
  let h; addEventListener('pickbright:changed', () => { if (!user) return; clearTimeout(h); h = setTimeout(() => sync().catch((e) => console.warn('sync', e)), 1500); });
  addEventListener('online', () => user && sync().catch(() => {}));
}
async function entered() {
  try { const o = db().getItem(OWNER); if (o && o !== user.id) await clearPersonal(); db().setItem(OWNER, user.id); await sync(); } catch (e) { console.warn('sync', e); }
}
/** The newer side wins, product by product. */
export function plan(local, remote) {
  const key = (x) => x.list + ':' + x.code, L = new Map(local.map((x) => [key(x), x])), R = new Map(remote.map((x) => [key(x), x]));
  return { up: local.filter((x) => !(R.get(key(x))?.at >= x.at)), down: remote.filter((x) => !(L.get(key(x))?.at >= x.at)) };
}
let running = null;
export const sync = () => (running ||= doSync().finally(() => { running = null; }));
async function doSync() {
  if (!user) return; const c = await client(), remote = [], id = user.id;
  for (let i = 0; ; i += 1000) { const { data, error } = await c.from('items').select('list,code,name,brand,img,kind,score,cat,gone,at').order('list').order('code').range(i, i + 999); if (error) throw error; remote.push(...data); if (data.length < 1000) break; }
  const { up, down } = plan(await localItems(), remote.map((x) => ({ ...x, at: Date.parse(x.at) })));
  if (user?.id !== id) return;
  for (let i = 0; i < up.length; i += 500) { const { error } = await c.from('items').upsert(up.slice(i, i + 500).map((x) => ({ ...x, user_id: id, at: new Date(x.at).toISOString() }))); if (error) throw error; }
  if (down.length) { await applyItems(down); dispatchEvent(new Event('pickbright:synced')); }
}
const ERR = { invalid_credentials: 'e_wrong', user_already_exists: 'e_exists', email_exists: 'e_exists', weak_password: 'e_weak', email_not_confirmed: 'checkMail', over_email_send_rate_limit: 'e_later', over_request_rate_limit: 'e_later', same_password: 'e_same', email_address_invalid: 'e_mail', email_address_not_authorized: 'e_closed', validation_failed: 'e_mail' };
/** Runs one account action. Gives back the key of the text to show, or '' when it worked. */
const act = async (f) => { try { const { data, error } = await f(await client()); if (error) throw error; return data; } catch (e) { console.warn('account', e); throw new Error(ERR[e.code] || (e.name === 'AuthRetryableFetchError' || e instanceof TypeError || /failed to fetch|load failed|networkerror/i.test(e.message) ? 'e_net' : 'e_other')); } };
const back = () => location.origin + '/';
export const signIn = (email, password) => act((c) => c.auth.signInWithPassword({ email, password }));
/** True when the person is in at once, false when they first have to open the email. */
export const signUp = async (email, password) => !!(await act((c) => c.auth.signUp({ email, password, options: { emailRedirectTo: back() } }))).session;
export const signWith = (provider) => act((c) => c.auth.signInWithOAuth({ provider, options: { redirectTo: back() } }));
export const forgot = (email) => act((c) => c.auth.resetPasswordForEmail(email, { redirectTo: back() }));
export const newPassword = async (password) => { await act((c) => c.auth.updateUser({ password })); recovery = false; tell(); };
/** Signing out also clears this phone, so the next person does not see the list. It stops if the list could not be saved first. */
export async function signOut() { try { await sync(); } catch (e) { throw new Error(e.code ? 'e_other' : 'e_net'); } await act((c) => c.auth.signOut({ scope: 'local' })); await clearPersonal(); db().removeItem(OWNER); dispatchEvent(new Event('pickbright:synced')); }
export async function deleteAccount() { await act((c) => c.rpc('delete_my_account')); await act((c) => c.auth.signOut({ scope: 'local' })).catch(() => {}); await clearPersonal(); db().removeItem(OWNER); dispatchEvent(new Event('pickbright:synced')); }
/** Offline with an old login the server side cannot be reached, and then nothing may be called deleted. */
const signedInBefore = () => { try { return !!db().getItem(TOKEN); } catch { return false; } };
/** Empties the person's rows but keeps the markers, so their other phones remove the products too. */
export const eraseRemote = () => (!user && signedInBefore() ? Promise.reject(new Error('e_net')) : user ? act((c) => c.from('items').update({ gone: true, name: '', brand: '', img: '', score: null, cat: null, at: new Date().toISOString() }).eq('user_id', user.id)) : Promise.resolve());
let waysP; /** The Google button shows up by itself once it is switched on at the account server. Apple is for the iPhone app only: on the web it needs a key that has to be renewed twice a year. */
export const ways = () => (waysP ||= fetch(HOST + '/auth/v1/settings', { headers: { apikey: KEY } }).then((r) => (r.ok ? r.json() : Promise.reject(r.status))).then((x) => ['google'].filter((p) => x.external?.[p])).catch(() => { waysP = null; return []; }));
export function useAccount() { const [, draw] = useState(0); useEffect(() => { const f = () => draw((n) => n + 1); watchers.add(f); return () => watchers.delete(f); }, []); return { user, recovery, failed }; }
