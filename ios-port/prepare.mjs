import fs from 'node:fs';
const change = (path, oldText, newText) => {
  const text = fs.readFileSync(path, 'utf8');
  if (text.includes(newText)) return;
  if (!text.includes(oldText)) throw new Error('iOS patch target changed: ' + path + ' / ' + oldText.slice(0, 100));
  fs.writeFileSync(path, text.replace(oldText, newText));
};
const config = {
  appId: process.env.IOS_BUNDLE_ID || 'com.godforgestudios.pickbright',
  appName: 'PickBright',
  webDir: 'dist',
  ios: { contentInset: 'never', preferredContentMode: 'mobile', backgroundColor: '#E8ECF1' },
};
// No server.url: the release includes the web application and product data inside the app.
fs.writeFileSync('capacitor.config.json', JSON.stringify(config, null, 2) + '\n');
fs.copyFileSync('ios-port/scan.jsx', 'src/ui/scan.jsx');
change('src/main.jsx', "if (import.meta.env.PROD && 'serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});", "// Native iOS uses bundled assets, not a service worker.");
change('src/lib/geo.js', "export async function guessCountry(get = fetch, ms = 2500) {\n  try {\n    const r = await get('/geo', { cache: 'no-store', signal: AbortSignal.timeout(ms) });\n    const { cc } = await r.json();\n    return COUNTRIES.some((c) => c[0] === cc) ? cc : null;\n  } catch { return null; }\n}", "export async function guessCountry() { return null; } // Native iOS: country is selected manually.");
change('src/lib/account.js', "import { useEffect, useState } from 'preact/hooks';", "import { App as NativeApp } from '@capacitor/app';\nimport { Browser } from '@capacitor/browser';\nimport { useEffect, useState } from 'preact/hooks';");
change('src/lib/account.js', 'export function startAccount() {', 'export function startAccount() {\n  startNativeLinks();');
change('src/lib/account.js', "const back = () => location.origin + '/';", `const callbackScheme = '${config.appId}';
const back = () => callbackScheme + '://auth/callback';
const handledCodes = new Set();
async function handleNativeLink(raw) {
  try {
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
  } catch { console.warn('PickBright: account link could not be completed'); }
}
function startNativeLinks() {
  NativeApp.addListener('appUrlOpen', ({ url }) => handleNativeLink(url)).catch(() => {});
  NativeApp.getLaunchUrl().then((result) => { if (result?.url) handleNativeLink(result.url); }).catch(() => {});
}`);
change('src/lib/account.js', "export const signWith = (provider) => act((c) => c.auth.signInWithOAuth({ provider, options: { redirectTo: back() } }));", "export const signWith = async (provider) => { const data = await act((c) => c.auth.signInWithOAuth({ provider, options: { redirectTo: back(), skipBrowserRedirect: true } })); if (data?.url) await Browser.open({ url: data.url }); };");
