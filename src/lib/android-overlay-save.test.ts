import { describe, it, expect, vi } from 'vitest';
import { commitAndroidDraft } from './android-overlay-save';
import type { Note } from './db';

const draft = { requestId: '12345678-1234-1234-1234-123456789abc', title: 'Offline thought', text: 'First line\n<script>alert(1)</script>' };
function setup() {
  const rows = new Map<string, Note>();
  const store = {
    getNote: vi.fn(async (id: string) => rows.get(id)),
    saveNote: vi.fn(async (note: Note) => { rows.set(note.id, note); }),
    flush: vi.fn(async () => {}),
  };
  const ack = vi.fn(async () => {});
  return { rows, store, ack };
}
describe('Android floating draft handoff', () => {
  it('confirms a note write and durable flush before acknowledging the draft', async () => {
    const { store, ack, rows } = setup();
    ack.mockImplementation(async () => {
      expect(store.flush).toHaveBeenCalledOnce();
      expect(rows.size).toBe(1);
      expect(store.getNote).toHaveBeenCalledTimes(2);
    });
    const id = await commitAndroidDraft(draft, store, ack);
    expect(rows.get(id)?.title).toBe('Offline thought');
    expect(ack).toHaveBeenCalledWith(draft.requestId);
  });
  it('keeps native draft unacknowledged when a note write fails', async () => {
    const { store, ack } = setup();
    store.saveNote.mockRejectedValue(new Error('Disk full'));
    await expect(commitAndroidDraft(draft, store, ack)).rejects.toThrow('Disk full');
    expect(ack).not.toHaveBeenCalled();
  });
  it('does not acknowledge when durable flush fails', async () => {
    const { store, ack } = setup();
    store.flush.mockRejectedValue(new Error('IndexedDB unavailable'));
    await expect(commitAndroidDraft(draft, store, ack)).rejects.toThrow('IndexedDB unavailable');
    expect(ack).not.toHaveBeenCalled();
  });
  it('does not acknowledge when the saved note cannot be read back', async () => {
    const { store, ack } = setup();
    store.getNote.mockResolvedValue(undefined);
    await expect(commitAndroidDraft(draft, store, ack)).rejects.toThrow('could not confirm');
    expect(ack).not.toHaveBeenCalled();
  });
  it('retries a failed acknowledgement without duplicating or overwriting the note', async () => {
    const { store, ack, rows } = setup();
    ack.mockRejectedValueOnce(new Error('Process stopped'));
    await expect(commitAndroidDraft(draft, store, ack)).rejects.toThrow('Process stopped');
    const row = Array.from(rows.values())[0];
    row.title = 'Edited afterwards';
    row.isDeleted = true;
    await commitAndroidDraft(draft, store, ack);
    expect(rows.size).toBe(1);
    expect(store.saveNote).toHaveBeenCalledOnce();
    expect(row.title).toBe('Edited afterwards');
    expect(row.isDeleted).toBe(true);
  });
  it('treats native text as plain text rather than executable markup', async () => {
    const { store, ack, rows } = setup();
    const id = await commitAndroidDraft(draft, store, ack);
    expect(rows.get(id)?.content).toBe('<p>First line<br>&lt;script&gt;alert(1)&lt;/script&gt;</p>');
  });
  it('rejects empty drafts and invalid handoff IDs without creating a note', async () => {
    const { store, ack } = setup();
    await expect(commitAndroidDraft({ ...draft, title: '', text: ' ' }, store, ack)).rejects.toThrow('empty');
    await expect(commitAndroidDraft({ ...draft, requestId: '../../notes' }, store, ack)).rejects.toThrow('Invalid');
    expect(store.saveNote).not.toHaveBeenCalled();
    expect(ack).not.toHaveBeenCalled();
  });
});
