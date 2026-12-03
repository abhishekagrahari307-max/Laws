import { useCallback, useEffect, useState } from 'react';
import { DraftValues } from './draftComposer';
import { DEFAULT_PAGE_SETTINGS, DraftPageSettings } from './draftExport';

/**
 * VidhiDraft document library — stored only in this browser (localStorage).
 * Nothing is uploaded to any server.
 */

export const DRAFT_STORAGE_KEY = 'laws_vidhidraft_docs';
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

export function loadDocs(): DraftDoc[] {
  if (typeof localStorage === 'undefined') return [];
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isDoc).map((d) => ({
      ...d,
      lang: d.lang ?? 'en',
      status: d.status ?? 'draft',
      values: d.values ?? {},
      settings: { ...DEFAULT_PAGE_SETTINGS, ...(d.settings ?? {}) },
    }));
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
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const upsert = useCallback((doc: DraftDoc) => {
    setDocs((prev) => {
      const next = prev.filter((d) => d.id !== doc.id);
      return [{ ...doc, updatedAt: new Date().toISOString() }, ...next];
    });
  }, []);

  const remove = useCallback((id: string) => setDocs((prev) => prev.filter((d) => d.id !== id)), []);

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
