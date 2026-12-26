import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { AndroidOverlay, isNativeAndroid } from '@/lib/android-overlay';

export function AndroidOverlaySettings() {
  const [status, setStatus] = useState({ allowed: false, running: false });
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  useEffect(() => {
    if (!isNativeAndroid()) return;
    const refresh = () => { void AndroidOverlay.status().then(setStatus).catch(() => setMessage('Unable to check the Android floating editor.')); };
    refresh();
    window.addEventListener('focus', refresh);
    document.addEventListener('visibilitychange', refresh);
    const timer = window.setInterval(refresh, 1500);
    return () => {
      window.removeEventListener('focus', refresh);
      document.removeEventListener('visibilitychange', refresh);
      window.clearInterval(timer);
    };
  }, []);
  if (!isNativeAndroid()) return null;
  const act = async (action: () => Promise<void>) => {
    setBusy(true); setMessage('');
    try { await action(); setStatus(await AndroidOverlay.status()); }
    catch (e) { setMessage(e instanceof Error ? e.message : 'The floating editor could not start.'); }
    finally { setBusy(false); }
  };
  return (
    <section className="space-y-3" aria-label="Android floating editor">
      <h3 className="text-sm font-medium text-foreground">Display over other apps</h3>
      <p className="text-xs text-muted-foreground">Start the bubble here, then tap it over another app to write. Drag to move or resize. Save / Maximize returns to Novaryn to confirm your note is saved. Drafts stay on this device until confirmed.</p>
      <p className="text-xs text-muted-foreground">Android shows an ongoing notification while the bubble runs. You can stop it there or below.</p>
      {!status.allowed && <Button disabled={busy} onClick={() => act(() => AndroidOverlay.requestOverlayPermission())}>Allow display over other apps</Button>}
      {status.allowed && <Button disabled={busy} onClick={() => act(() => status.running ? AndroidOverlay.stop() : AndroidOverlay.start())}>{status.running ? 'Stop floating editor' : 'Launch floating editor'}</Button>}
      <p role="status" className="text-xs text-muted-foreground">{message || (status.running ? 'Floating editor is running' : status.allowed ? 'Permission granted — ready to launch' : 'Android overlay permission is required')}</p>
    </section>
  );
}
