import DOMPurify from 'dompurify';
import type { Note } from './db';

export interface AndroidDraft { requestId: string; title: string; text: string }
interface NoteStore {
  getNote: (id: string) => Promise<Note | undefined>;
  saveNote: (note: Note) => Promise<void>;
  flush: () => Promise<void>;
}

/** Stable native ID makes retry after a crash/failed acknowledgement idempotent. */
export async function saveAndroidDraft(draft: AndroidDraft, store: NoteStore): Promise<string> {
  if (!/^[a-f0-9-]{36}$/i.test(draft.requestId) || typeof draft.title !== 'string' ||
      typeof draft.text !== 'string' || draft.title.length > 200 || draft.text.length > 100000) {
    throw new Error('Invalid floating draft.');
  }
  if (!draft.title.trim() && !draft.text.trim()) throw new Error('The floating draft is empty.');
  const id = `android-quick-${draft.requestId}`;
  const existing = await store.getNote(id);
  // An acknowledged-late retry must not overwrite subsequent edits or restore trash.
  if (existing) { await store.flush(); return id; }
  const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const now = new Date();
  const note: Note = {
    id, title: draft.title.trim() || 'Quick Note',
    content: DOMPurify.sanitize(`<p>${escape(draft.text).replace(/\r?\n/g, '<br>')}</p>`, { ALLOWED_TAGS: ['p', 'br'], ALLOWED_ATTR: [] }),
    workspace: '', subcategory: '', color: '', tags: [],
    isPinned: false, isStarred: false, isDeleted: false,
    createdAt: now, updatedAt: now,
  };
  await store.saveNote(note);
  await store.flush();
  const confirmed = await store.getNote(id);
  if (!confirmed || confirmed.content !== note.content || confirmed.title !== note.title) {
    throw new Error('Novaryn could not confirm the note was saved.');
  }
  return id;
}

export async function commitAndroidDraft(
  draft: AndroidDraft, store: NoteStore, acknowledge: (requestId: string) => Promise<void>,
): Promise<string> {
  const id = await saveAndroidDraft(draft, store);
  await acknowledge(draft.requestId);
  return id;
}
