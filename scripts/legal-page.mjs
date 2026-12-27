// Plain pages with the same texts as the app, for stores and anyone without the app: /privacy.html and /delete-account.html
import { writeFileSync } from 'node:fs';
import { privacy, terms, MAIL, DATE } from '../src/lib/legal.js';
const LANG = { en: 'English', el: 'Ελληνικά', nl: 'Nederlands', fr: 'Français', de: 'Deutsch', pl: 'Polski', ro: 'Română' };
const DEL = {
  en: ['Delete your account', 'In the app: Profile, More, Delete account. Your account, scans, saved products and shelf are deleted at once.', 'Without the app: write to us from the email of your account and ask for deletion. We do it within 30 days.', 'Backups may stay a little longer. Data that is only on your phone goes when you remove the app or choose Delete all in the app.'],
  el: ['Διαγραφή λογαριασμού', 'Στην εφαρμογή: Προφίλ, Άλλα, Διαγραφή λογαριασμού. Σβήνονται αμέσως ο λογαριασμός, οι σαρώσεις, τα αποθηκευμένα και το ράφι σου.', 'Χωρίς την εφαρμογή: γράψε μας από το email του λογαριασμού σου και ζήτησε διαγραφή. Γίνεται μέσα σε 30 ημέρες.', 'Αντίγραφα ασφαλείας μπορεί να μείνουν λίγο ακόμα. Όσα υπάρχουν μόνο στο κινητό σου σβήνονται όταν αφαιρέσεις την εφαρμογή ή τα σβήσεις από μέσα.'],
};
const esc = (x) => x.replace(/&/g, '&amp;').replace(/</g, '&lt;').split(MAIL).join(`<a href="mailto:${MAIL}">${MAIL}</a>`);
const page = (title, body) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PickBright: ${title}</title><style>body{max-width:680px;margin:0 auto;padding:24px 18px 60px;background:#E8ECF1;color:#14213D;font:17px/1.5 system-ui,sans-serif}h2{margin-top:48px}h3{margin-bottom:0}p{margin-top:6px}nav a{display:inline-block;padding:8px 10px 8px 0}a{color:inherit}</style></head><body>${body}</body></html>`;
const doc = (d, l) => d[l].map(([h, x]) => `<h3>${esc(h)}</h3><p>${esc(x)}</p>`).join('');
writeFileSync('dist/privacy.html', page('Privacy policy and terms', `<h1>PickBright</h1><p>${DATE}</p><nav>${Object.entries(LANG).map(([l, n]) => `<a href="#${l}">${n}</a>`).join('')}</nav>` + Object.keys(LANG).map((l) => `<section id="${l}" lang="${l}"><h2>${LANG[l]}</h2>${doc(privacy, l)}<hr>${doc(terms, l)}</section>`).join('') + '<p><a href="/delete-account.html">Delete your account</a></p>'));
writeFileSync('dist/delete-account.html', page('Delete your account', Object.entries(DEL).map(([l, [h, ...x]]) => `<section lang="${l}"><h2>${h}</h2>${x.map((y) => `<p>${esc(y)}</p>`).join('')}<p><a href="mailto:${MAIL}?subject=PickBright%20delete">${MAIL}</a></p></section>`).join('')));
