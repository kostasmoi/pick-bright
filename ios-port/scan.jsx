import { useState, useRef } from 'preact/hooks';
import { CapacitorBarcodeScanner } from '@capacitor/barcode-scanner';
import { decodeImage } from '../lib/scanner.js';
import { validBarcode, codeKey } from '../lib/text.js';
import { markScanned } from './product.jsx';
import { useApp, Icon, go } from './parts.jsx';

export function Scan() {
  const { t } = useApp();
  const [num, setNum] = useState(''), [msg, setMsg] = useState(''), [busy, setBusy] = useState(false);
  const lock = useRef(false);
  const done = (c) => { const k = codeKey(c); markScanned(k); go('p/' + k); };
  const open = async () => {
    if (lock.current) return;
    lock.current = true; setBusy(true); setMsg('');
    try {
      // The Capacitor 8 barcode API defines ALL as 17, BACK as 1, PORTRAIT as 1.
      // Validate the result against the existing EAN/UPC validator before lookup.
      const result = await CapacitorBarcodeScanner.scanBarcode({
        hint: 17, cameraDirection: 1, scanOrientation: 1,
        scanInstructions: t('scanHint'), scanButton: false,
      });
      const code = result?.ScanResult;
      if (code) validBarcode(code) ? done(code) : setMsg('badCode');
    } catch (e) {
      const why = String(e?.message || e?.code || '');
      if (!/cancel/i.test(why)) setMsg(/permission|denied/i.test(why) ? 'camDenied' : 'camNone');
    } finally { lock.current = false; setBusy(false); }
  };
  const submit = (e) => { e.preventDefault(); validBarcode(num) ? done(num) : setMsg('badCode'); };
  const photo = async (e) => {
    const f = e.target.files[0]; e.target.value = ''; if (!f) return;
    setMsg('');
    try { const bmp = await createImageBitmap(f); try { const c = await decodeImage(bmp); c ? done(c) : setMsg('noCodePhoto'); } finally { bmp.close?.(); } }
    catch { setMsg('noCodePhoto'); }
  };
  return <div class="scan"><h1 class="sr">{t('scan')}</h1>
    <div class="view off" style={{ height: 'min(42vh, 360px)' }}>
      <div style={{ display: 'grid', gap: '18px', justifyItems: 'center', textAlign: 'center', padding: '20px' }}>
        <Icon n="scan" /><span>{t('scanHint')}</span>
        <button type="button" class="btn" disabled={busy} onClick={open} style={{ background: 'var(--tag)', color: 'var(--ink)' }}>{t('scan')}</button>
      </div>
    </div>
    <form onSubmit={submit}><label for="num">{t('typeCode')}</label>
      <div class="inline"><input id="num" inputMode="numeric" autoComplete="off" value={num} onInput={(e) => { setNum(e.target.value); setMsg(''); }} placeholder="5201234567890" /><button class="btn main">{t('find')}</button></div>
      {msg && <p class="err" role="alert">{t(msg)}</p>}
      <label class="btn file"><Icon n="camera" />{t('fromPhoto')}<input type="file" accept="image/*" onChange={photo} /></label>
    </form>
  </div>;
}
