import '@fontsource-variable/sofia-sans'; import '@fontsource-variable/sofia-sans-extra-condensed'; import './style.css';
import { render } from 'preact'; import { App } from './ui/app.jsx';
render(<App />, document.getElementById('app'));
if (import.meta.env.PROD && 'serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
navigator.storage?.persist?.().catch(() => {});
