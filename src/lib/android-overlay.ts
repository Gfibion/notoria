import { Capacitor, registerPlugin } from '@capacitor/core';
import { getNote, saveNote } from './db';
import { commitAndroidDraft, type AndroidDraft } from './android-overlay-save';
import { QUICK_NOTE_SESSION_KEY } from './quick-note-overlay';
import { toast } from 'sonner';
import { database } from './watermelon';

interface OverlayPlugin {
  status(): Promise<{ allowed: boolean; running: boolean }>;
  requestOverlayPermission(): Promise<void>;
  start(): Promise<void>;
  stop(): Promise<void>;
  pendingDraft(): Promise<{ draft?: AndroidDraft }>;
  acknowledge(options: { requestId: string }): Promise<void>;
  addListener(name: 'draftReady', callback: () => void): Promise<{ remove(): Promise<void> }>;
}
export const AndroidOverlay = registerPlugin<OverlayPlugin>('NovarynOverlay');
export const isNativeAndroid = () => Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'android';
let initialized = false;
let busy = false;

/** Run only after the legacy migration; on resume recover a draft even after process death. */
export function initAndroidOverlayHost(): void {
  if (!isNativeAndroid() || initialized) return;
  initialized = true;
  const consume = async () => {
    if (busy || document.visibilityState === 'hidden') return;
    busy = true;
    try {
      const { draft } = await AndroidOverlay.pendingDraft();
      if (!draft) return;
      const flush = () => new Promise<void>((resolve, reject) => {
        void database.adapter.unsafeExecute({
          loki: loki => { loki.saveDatabase(error => error ? reject(error) : resolve()); },
        }).catch(reject);
      });
      const id = await commitAndroidDraft(draft, { getNote, saveNote, flush },
        requestId => AndroidOverlay.acknowledge({ requestId }));
      window.dispatchEvent(new Event('notes-changed'));
      sessionStorage.setItem(QUICK_NOTE_SESSION_KEY, id);
      toast.success('Quick note saved in Novaryn');
      if ((window as any).__novarynIndexActive) {
        window.dispatchEvent(new CustomEvent('novaryn-open-note'));
      } else {
        window.location.assign('/app');
      }
    } catch {
      toast.error('Your floating draft is retained. Reopen Novaryn to retry saving.');
    } finally { busy = false; }
  };
  void AndroidOverlay.addListener('draftReady', () => { void consume(); }).catch(() => {
    toast.error('The Android floating editor is unavailable in this installation.');
  });
  document.addEventListener('visibilitychange', () => { void consume(); });
  window.addEventListener('focus', () => { void consume(); });
  void consume();
}
