import fs from 'node:fs';
const change = (path, oldText, newText) => {
  const text = fs.readFileSync(path, 'utf8');
  if (text.includes(newText)) return;
  if (!text.includes(oldText)) throw new Error('iOS patch target changed: ' + path + ' / ' + oldText.slice(0, 100));
  fs.writeFileSync(path, text.replace(oldText, newText));
};
// The Google client for iPhone apps. Its number is public. With it Google's page names PickBright; without it the sign-in goes through Supabase's address.
const googleId = fs.existsSync('ios-port/google-client-id.txt') ? fs.readFileSync('ios-port/google-client-id.txt', 'utf8').trim() : '';
if (googleId && !/^[\w-]+\.apps\.googleusercontent\.com$/.test(googleId)) throw new Error('ios-port/google-client-id.txt is not a Google client ID');
const config = {
  appId: process.env.IOS_BUNDLE_ID || 'com.moysiadis.pickbright',
  appName: 'PickBright',
  webDir: 'dist',
  ios: { contentInset: 'never', preferredContentMode: 'mobile', backgroundColor: '#E8ECF1' },
};
// No server.url: the release includes the web application and product data inside the app.
fs.writeFileSync('capacitor.config.json', JSON.stringify(config, null, 2) + '\n');
fs.copyFileSync('ios-port/scan.jsx', 'src/ui/scan.jsx');
change('src/main.jsx', "if (import.meta.env.PROD && 'serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});", "// Native iOS uses bundled assets, not a service worker.");
change('src/lib/geo.js', "export async function guessCountry(get = fetch, ms = 2500) {\n  try {\n    const r = await get('/geo', { cache: 'no-store', signal: AbortSignal.timeout(ms) });\n    const { cc } = await r.json();\n    return COUNTRIES.some((c) => c[0] === cc) ? cc : null;\n  } catch { return null; }\n}", "export async function guessCountry() { return null; } // Native iOS: country is selected manually.");
change('src/lib/account.js', "import { useEffect, useState } from 'preact/hooks';", "import { App as NativeApp } from '@capacitor/app';\nimport { Browser } from '@capacitor/browser';\nimport { CapacitorHttp, registerPlugin } from '@capacitor/core';\nimport { useEffect, useState } from 'preact/hooks';");
change('src/lib/account.js', 'export function startAccount() {', 'export function startAccount() {\n  startNativeLinks();');
change('src/lib/account.js', "const back = () => location.origin + '/';", `const callbackScheme = '${config.appId}';
const back = () => callbackScheme + '://auth/callback';
const handledCodes = new Set();
const GOOGLE = '${googleId}', GOOGLE_BACK = GOOGLE.split('.').reverse().join('.') + ':/signin';
const random = () => [...crypto.getRandomValues(new Uint8Array(32))].map((x) => x.toString(16).padStart(2, '0')).join('');
// Kept on the phone: iOS may close the app while Google's page is open.
const ASKED = 'pickbright.google', takeAsked = () => { try { const x = JSON.parse(localStorage.getItem(ASKED)); return Date.now() - x.at < 9e5 ? x : null; } catch { return null; } };
/** Google's own page, without Supabase in between. The answer comes back through the app's Google address. */
async function googleOpen() {
  const asked = { state: random(), proof: random(), at: Date.now() }; localStorage.setItem(ASKED, JSON.stringify(asked)); failed = ''; tell();
  await Browser.open({ url: 'https://accounts.google.com/o/oauth2/v2/auth?' + new URLSearchParams({ client_id: GOOGLE, redirect_uri: GOOGLE_BACK, response_type: 'code', scope: 'openid email profile', state: asked.state, code_challenge: asked.proof, code_challenge_method: 'plain', prompt: 'select_account' }) });
}
async function googleBack(u) {
  const mine = takeAsked(), code = u.searchParams.get('code'); await Browser.close().catch(() => {}); if (!mine || u.searchParams.get('state') !== mine.state) return;
  localStorage.removeItem(ASKED); if (!code) { if (u.searchParams.get('error') !== 'access_denied') throw new Error('e_other'); return; }
  const r = await CapacitorHttp.post({ url: 'https://oauth2.googleapis.com/token', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, data: new URLSearchParams({ client_id: GOOGLE, redirect_uri: GOOGLE_BACK, grant_type: 'authorization_code', code, code_verifier: mine.proof }).toString() });
  if (!r.data?.id_token) throw new Error('google ' + r.status);
  await act((c) => c.auth.signInWithIdToken({ provider: 'google', token: r.data.id_token, access_token: r.data.access_token }));
}
async function handleNativeLink(raw) {
  try {
    if (GOOGLE && raw.startsWith(GOOGLE_BACK)) return await googleBack(new URL(raw));
    const u = new URL(raw);
    if (u.protocol !== callbackScheme + ':' || u.hostname !== 'auth' || u.pathname !== '/callback') return;
    const code = u.searchParams.get('code');
    if (!code || handledCodes.has(code)) return;
    handledCodes.add(code);
    await Browser.close().catch(() => {});
    const c = await client();
    const { data, error } = await c.auth.exchangeCodeForSession(code);
    if (error) throw error;
    if (data?.redirectType === 'recovery') { recovery = true; tell(); }
  } catch (e) { console.warn('PickBright: account link could not be completed'); failed = /^e_/.test(e.message) ? e.message : navigator.onLine === false ? 'e_net' : 'e_other'; tell(); }
}
function startNativeLinks() {
  NativeApp.addListener('appUrlOpen', ({ url }) => handleNativeLink(url)).catch(() => {});
  NativeApp.getLaunchUrl().then((result) => { if (result?.url) handleNativeLink(result.url); }).catch(() => {});
}`);
change('src/lib/account.js', "export const signWith = (provider) => act((c) => c.auth.signInWithOAuth({ provider, options: { redirectTo: back() } }));", `const AppleLogin = registerPlugin('AppleLogin');
/** Apple through the iOS sheet, Google through a browser sheet that comes back to the app. Closing the sheet is not an error. */
export async function signWith(provider) {
  if (provider === 'google' && GOOGLE) return googleOpen();
  if (provider !== 'apple') { const data = await act((c) => c.auth.signInWithOAuth({ provider, options: { redirectTo: back(), skipBrowserRedirect: true } })); if (data?.url) await Browser.open({ url: data.url }); return; }
  const nonce = [...crypto.getRandomValues(new Uint8Array(24))].map((x) => x.toString(16).padStart(2, '0')).join(''); let r;
  try { r = await AppleLogin.authorize({ nonce }); }
  catch (e) { console.warn('apple', e); throw new Error(e.code === 'CANCELED' ? '' : 'e_other'); }
  await act((c) => c.auth.signInWithIdToken({ provider: 'apple', token: r.token, nonce }));
  if (r.name) await act((c) => c.auth.updateUser({ data: { full_name: r.name } })).catch(() => {});
}`);
change('src/lib/account.js', "['google'].filter", "['apple', 'google'].filter");
// The catalog is packed into a few files, see pack.mjs.
fs.copyFileSync('ios-port/bundled.js', 'src/lib/bundled.js');
change('src/lib/lookup.js', "import additives from '../rules/additives.json';", "import { bundled } from './bundled.js';\nimport additives from '../rules/additives.json';");
change('src/lib/lookup.js', "export const data = (p) => json('/data/' + p);", "export const data = (p) => bundled(p);");
// Inside the app location.origin is capacitor://localhost, which nobody else can open.
change('src/ui/profile.jsx', "url: location.origin + '/' }", "url: 'https://pickbright.netlify.app/' }");
// A web view cannot download a blob. The list goes through the iOS share sheet (Save to Files, mail, ...).
change('src/ui/app.jsx', "const u = URL.createObjectURL(new Blob(", "const file = new File(");
change('src/ui/app.jsx', "{ type: 'text/csv' })); const a = document.createElement('a'); a.href = u; a.download = 'pickbright-shop-test.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(u), 5000); }", "'pickbright-shop-test.csv', { type: 'text/csv' }); navigator.share({ files: [file] }).catch((e) => e.name !== 'AbortError' && console.warn('share', e)); }");
// The camera is allowed in the phone's settings, not in a browser.
const line = (path, row) => fs.writeFileSync(path, fs.readFileSync(path, 'utf8').replace(/^camDenied\|.*$/m, () => 'camDenied|' + row));
line('src/lib/i18n.js', 'Η κάμερα είναι κλειστή για το PickBright. Άνοιξέ την από τις Ρυθμίσεις του κινητού ή γράψε τον αριθμό.|The camera is off for PickBright. Allow it in the phone\'s Settings or type the number.|De camera staat uit voor PickBright. Sta hem toe in Instellingen of typ het nummer.|La caméra est désactivée pour PickBright. Autorise-la dans les Réglages ou tape le numéro.|Die Kamera ist für PickBright aus. Erlaube sie in den Einstellungen oder gib die Nummer ein.|Aparat jest wyłączony dla PickBright. Zezwól w Ustawieniach lub wpisz numer.|Camera este oprită pentru PickBright. Permite-o în Configurări sau scrie numărul.');
line('src/lib/i18n-more.js', 'PickBright için kamera kapalı. Ayarlar\'dan izin ver ya da numarayı yaz.|Камеру для PickBright вимкнено. Дозволь її в Параметрах або введи номер.|الكاميرا معطلة لتطبيق PickBright. اسمح بها من الإعدادات أو اكتب الرقم.|PickBright 的相机已关闭。请在“设置”中允许，或输入号码。');

// An account made with Apple: ask Apple once more, end the link there, then delete. If Apple's side fails the account is still deleted.
change('src/lib/account.js', 'export async function deleteAccount() {', `export async function deleteAccount() {
  if (user?.app_metadata?.providers?.includes('apple')) {
    let r; try { r = await AppleLogin.authorize({ nonce: random() }); } catch (e) { console.warn('apple', e); if (e.code === 'CANCELED') throw new Error(''); }
    if (r?.code) await act((c) => c.functions.invoke('apple-revoke', { body: { code: r.code } })).catch(() => {});
  }
 `);
// Only Apple and Google on the iPhone: no passwords and no emails to confirm.
change('src/ui/account.jsx', "other = useLoad(ways, []).value || [];", "list = useLoad(ways, []), other = list.value || [];");
change('src/ui/account.jsx', "<Head title={t(mode === 'up' ? 'accNew' : mode === 'in' ? 'signIn' : 'forgot')} back />", "<Head title={t('signIn')} back /><p class=\"lead dim\">{t('accText')}</p>");
change('src/ui/account.jsx', '<p class="dim or"><span>{t(\'orMail\')}</span></p></div>}', '</div>}{(a.msg || failed) && <p class="err pad" role="alert">{t(a.msg || failed)}</p>}{!list.loading && !other.length && <div class="pad"><p class="err" role="alert">{t(\'e_net\')}</p><button class="btn wide" onClick={list.retry}>{t(\'retry\')}</button></div>}');
change('src/ui/account.jsx', '{sent ? <p class="note" role="status">{t(sent)}</p> : <form', '{false && <form');
change('src/ui/account.jsx', '<p class="pad swap">{mode', '<p hidden style={{ display: \'none\' }}>{mode');
// The first release can go out without accounts: nothing leads to the sign-in page and no account code runs. IOS_ACCOUNTS=1 turns them on.
if (process.env.IOS_ACCOUNTS !== '1') {
  change('src/main.jsx', 'startAccount();\n', '// Accounts are off in this release.\n');
  change('src/ui/app.jsx', '{ login: <Login />, beauty:', '{ beauty:');
  change('src/ui/profile.jsx', '{!user && <section class="invite">', '{false && <section class="invite">');
  const answer = (path, row) => fs.writeFileSync(path, fs.readFileSync(path, 'utf8').replace(/^q4a\|.*$/m, () => 'q4a|' + row));
  answer('src/lib/i18n.js', 'Ναι, προς το παρόν. Σαρώσεις, αποθηκευμένα και ράφι μένουν μόνο σε αυτό το κινητό.|Yes, for now. Scans, saved items and shelf stay on this phone only.|Ja, voorlopig wel. Scans, bewaarde producten en plank blijven alleen op deze telefoon.|Oui, pour le moment. Scans, enregistrements et étagère restent uniquement sur ce téléphone.|Ja, vorerst. Scans, Gemerktes und Regal bleiben nur auf diesem Handy.|Tak, na razie. Skany, zapisane i półka zostają tylko na tym telefonie.|Da, deocamdată. Scanările, salvatele și raftul rămân doar pe acest telefon.');
  answer('src/lib/i18n-more.js', 'Şimdilik evet. Taramaların, kaydettiklerin ve rafın yalnızca bu telefonda kalır.|Поки що так. Сканування, збережене та полиця лишаються тільки на цьому телефоні.|نعم، حاليًا. تبقى عمليات المسح والمحفوظات والرف على هذا الهاتف فقط.|目前会。扫描、收藏和架子只保存在这部手机上。');
}
