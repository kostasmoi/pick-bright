import '@fontsource-variable/sofia-sans'; import '@fontsource-variable/sofia-sans-extra-condensed'; import './style.css';
import { startAccount } from './lib/account.js'; import { loadShots } from './lib/store.js'; import { render } from 'preact'; import { App } from './ui/app.jsx';
startAccount();
// The logo stays for a moment, then fades. It never waits for anything else.
const start = () => { render(<App />, document.getElementById('app')); const s = document.getElementById('splash'); if (s) setTimeout(() => { s.classList.add('off'); setTimeout(() => s.remove(), 350); }, Math.max(0, 1300 - performance.now())); };
Promise.race([loadShots(), new Promise((r) => setTimeout(r, 800))]).then(start, start);
if (import.meta.env.PROD && 'serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
navigator.storage?.persist?.().catch(() => {});
// Free hosting adds its own badge at the bottom right. Keep it visible and lift our controls above it.
const lift = () => { const b = document.getElementById('nl-badge-frame'); document.documentElement.style.setProperty('--badge', b && getComputedStyle(b).display !== 'none' ? '62px' : '0px'); };
const seen = new MutationObserver(lift); seen.observe(document.documentElement, { childList: true }); seen.observe(document.body, { childList: true }); lift();
