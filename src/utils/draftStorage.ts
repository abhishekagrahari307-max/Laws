import { useCallback, useEffect, useState } from 'react';
import { DraftValues } from './draftComposer';
import { DEFAULT_PAGE_SETTINGS, DraftPageSettings } from './draftExport';

/**
 * VidhiDraft document library — stored in this browser (localStorage).
 * Nothing leaves the device unless the user signs in to optional Cloud Sync.
 */

export const DRAFT_STORAGE_KEY = 'laws_vidhidraft_docs';
/** Deleted-document markers so Cloud Sync does not resurrect removed drafts. */
export const DRAFT_TOMBSTONE_KEY = 'laws_vidhidraft_tombstones';
/** Fired after Cloud Sync rewrites the library so open views reload it. */
export const DRAFT_LIBRARY_EVENT = 'laws-vidhidraft-library-changed';
export const MAX_VERSIONS = 25;
export const MAX_DOCS = 200;

export type DocLang = 'en' | 'hi' | 'bilingual';
export type DocStatus = 'draft' | 'final';

export interface DraftVersion {
  id: string;
  at: string;
  label: string;
  text: string;
}

export interface DraftDoc {
  id: string;
  title: string;
  templateId?: string;
  lang: DocLang;
  courtId?: string;
  values: DraftValues;
  text: string;
  settings: DraftPageSettings;
  status: DocStatus;
  signature?: string;
  /** While true, editing the detail form regenerates the text automatically. */
  autoSync?: boolean;
  versions: DraftVersion[];
  createdAt: string;
  updatedAt: string;
}

export function newId(prefix = 'doc'): string {
  const rnd =
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID().slice(0, 8)
      : Math.random().toString(36).slice(2, 10);
  return `${prefix}-${Date.now().toString(36)}-${rnd}`;
}

function isDoc(x: unknown): x is DraftDoc {
  if (!x || typeof x !== 'object') return false;
  const d = x as Record<string, unknown>;
  return typeof d.id === 'string' && typeof d.title === 'string' && typeof d.text === 'string' && Array.isArray(d.versions);
}

/** Validates an untrusted document (localStorage or Cloud Sync) and fills defaults. */
export function normalizeDoc(x: unknown): DraftDoc | null {
  if (!isDoc(x)) return null;
  const now = new Date().toISOString();
  return {
    ...x,
    lang: x.lang ?? 'en',
    status: x.status === 'final' ? 'final' : 'draft',
    values: x.values && typeof x.values === 'object' ? x.values : {},
    settings: { ...DEFAULT_PAGE_SETTINGS, ...(x.settings ?? {}) },
    versions: x.versions.slice(0, MAX_VERSIONS),
    createdAt: typeof x.createdAt === 'string' ? x.createdAt : now,
    updatedAt: typeof x.updatedAt === 'string' ? x.updatedAt : now,
  };
}

export function loadDocs(): DraftDoc[] {
  if (typeof localStorage === 'undefined') return [];
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map(normalizeDoc).filter((d): d is DraftDoc => d !== null);
  } catch {
    return [];
  }
}

export function persistDocs(docs: DraftDoc[]): boolean {
  if (typeof localStorage === 'undefined') return false;
  try {
    localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(docs.slice(0, MAX_DOCS)));
    return true;
  } catch {
    return false;
  }
}

export function loadTombstones(): Record<string, string> {
  if (typeof localStorage === 'undefined') return {};
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(DRAFT_TOMBSTONE_KEY) || '{}');
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const out: Record<string, string> = {};
    for (const [k, v] of Object.entries(parsed as Record<string, unknown>).slice(0, 1000)) {
      if (typeof v === 'string' && !Number.isNaN(Date.parse(v))) out[k] = v;
    }
    return out;
  } catch {
    return {};
  }
}

export function saveTombstones(t: Record<string, string>): void {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(DRAFT_TOMBSTONE_KEY, JSON.stringify(t));
  } catch {
    /* ignore quota errors */
  }
}

function recordTombstone(id: string): void {
  saveTombstones({ ...loadTombstones(), [id]: new Date().toISOString() });
}

/** Adds a version snapshot only when the text actually changed since the last snapshot. */
export function withVersion(doc: DraftDoc, label: string): DraftDoc {
  const last = doc.versions[0];
  if (last && last.text === doc.text) return doc;
  const v: DraftVersion = { id: newId('v'), at: new Date().toISOString(), label, text: doc.text };
  return { ...doc, versions: [v, ...doc.versions].slice(0, MAX_VERSIONS) };
}

export function useDraftLibrary() {
  const [docs, setDocs] = useState<DraftDoc[]>(() => loadDocs());
  const [storageOk, setStorageOk] = useState(true);

  useEffect(() => {
    setStorageOk(persistDocs(docs));
  }, [docs]);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === DRAFT_STORAGE_KEY) setDocs(loadDocs());
    };
    const onSync = () => setDocs(loadDocs());
    window.addEventListener('storage', onStorage);
    window.addEventListener(DRAFT_LIBRARY_EVENT, onSync);
    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener(DRAFT_LIBRARY_EVENT, onSync);
    };
  }, []);

  const upsert = useCallback((doc: DraftDoc) => {
    setDocs((prev) => {
      const next = prev.filter((d) => d.id !== doc.id);
      return [{ ...doc, updatedAt: new Date().toISOString() }, ...next];
    });
  }, []);

  const remove = useCallback((id: string) => {
    recordTombstone(id);
    setDocs((prev) => prev.filter((d) => d.id !== id));
  }, []);

  const duplicate = useCallback((id: string) => {
    setDocs((prev) => {
      const src = prev.find((d) => d.id === id);
      if (!src) return prev;
      const now = new Date().toISOString();
      return [{ ...src, id: newId(), title: `${src.title} (copy)`, versions: [], createdAt: now, updatedAt: now, status: 'draft' }, ...prev];
    });
  }, []);

  return { docs, upsert, remove, duplicate, storageOk };
}
