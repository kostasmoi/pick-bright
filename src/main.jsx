import '@fontsource-variable/sofia-sans'; import '@fontsource-variable/sofia-sans-extra-condensed'; import './style.css';
import { loadShots } from './lib/store.js'; import { render } from 'preact'; import { App } from './ui/app.jsx';
const start = () => render(<App />, document.getElementById('app'));
Promise.race([loadShots(), new Promise((r) => setTimeout(r, 800))]).then(start, start);
if (import.meta.env.PROD && 'serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
navigator.storage?.persist?.().catch(() => {});
// Free hosting adds its own badge at the bottom right. Keep it visible and lift our controls above it.
const lift = () => { const b = document.getElementById('nl-badge-frame'); document.documentElement.style.setProperty('--badge', b && getComputedStyle(b).display !== 'none' ? '62px' : '0px'); };
const seen = new MutationObserver(lift); seen.observe(document.documentElement, { childList: true }); seen.observe(document.body, { childList: true }); lift();
