const STORAGE_KEY = 'noviverse.progress.v1';

// Novi's mission journal. Device-local only: no accounts, no backend. Every
// read and write is defensive so private browsing or disabled storage never
// breaks the game; progress simply resets when the tab closes.
export class Progress {
  constructor(storage = safeStorage()) {
    this.storage = storage;
    this.listeners = new Set();
    this.entries = this.load();
  }
  load() {
    try {
      const raw = this.storage?.getItem(STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || typeof parsed.entries !== 'object' || !parsed.entries) return {};
      return parsed.entries;
    } catch {
      return {};
    }
  }
  save() {
    try {
      this.storage?.setItem(STORAGE_KEY, JSON.stringify({ version: 1, entries: this.entries }));
    } catch { /* storage unavailable: the journal lives for this session only */ }
  }
  has(id) { return Boolean(this.entries[id]); }
  when(id) { return this.entries[id] || null; }
  count(ids) { return ids.reduce((total, id) => total + (this.has(id) ? 1 : 0), 0); }
  // Returns true when the entry is new. Listeners receive the id, or null on reset.
  record(id) {
    if (!id || this.entries[id]) return false;
    this.entries[id] = new Date().toISOString();
    this.save();
    for (const listener of this.listeners) listener(id);
    return true;
  }
  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
  reset() {
    this.entries = {};
    try { this.storage?.removeItem(STORAGE_KEY); } catch { /* ignore */ }
    for (const listener of this.listeners) listener(null);
  }
}

function safeStorage() {
  try {
    const storage = globalThis.localStorage;
    if (!storage) return null;
    const probe = '__noviverse_probe__';
    storage.setItem(probe, '1');
    storage.removeItem(probe);
    return storage;
  } catch {
    return null;
  }
}
