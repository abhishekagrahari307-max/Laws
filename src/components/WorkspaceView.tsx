import React from 'react';
import {
  Bookmark,
  Download,
  ExternalLink,
  FileText,
  Trash2,
} from 'lucide-react';
import { ALL_PROVISIONS, ALL_STATUTES, STATUTE_BY_ID } from '../data';
import { AppView, LanguageMode, StatuteId } from '../types/legal';

interface WorkspaceViewProps {
  lang: LanguageMode;
  bookmarks: string[];
  onToggleBookmark: (id: string) => void;
  studiedIds: string[];
  notes: Record<string, string>;
  onSaveNote: (id: string, text: string) => void;
  onJumpToProvision: (statuteId: StatuteId, provisionId: string) => void;
}

export const WorkspaceView: React.FC<WorkspaceViewProps> = ({
  lang,
  bookmarks,
  onToggleBookmark,
  studiedIds,
  notes,
  onSaveNote,
  onJumpToProvision,
}) => {
  const bookmarkedProvisions = ALL_PROVISIONS.filter((p) => bookmarks.includes(p.id));
  const notedEntries = Object.entries(notes).filter(([, txt]) => txt.trim().length > 0);

  const exportNotesMarkdown = () => {
    const lines: string[] = [
      '# VidhiSanhita — Personal Legal Study Notes & Bookmarks',
      '',
      `Exported on: ${new Date().toISOString().slice(0, 10)}`,
      '',
      '## Personal Section Notes',
      '',
    ];

    if (notedEntries.length === 0) {
      lines.push('_No personal notes recorded yet._');
    } else {
      notedEntries.forEach(([id, text]) => {
        const prov = ALL_PROVISIONS.find((p) => p.id === id);
        if (prov) {
          const st = STATUTE_BY_ID[prov.statuteId];
          lines.push(`### ${prov.sectionLabel} (${st.shortName}) — ${prov.title}`);
          lines.push(text);
          lines.push('');
        }
      });
    }

    lines.push('## Bookmarked Provisions');
    lines.push('');
    bookmarkedProvisions.forEach((prov) => {
      const st = STATUTE_BY_ID[prov.statuteId];
      lines.push(`- **${prov.sectionLabel}** (${st.title}): ${prov.title}`);
    });

    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'vidhisanhita-study-notes.md';
    link.click();
  };

  return (
    <div className="space-y-8 pb-16">
      <div className="glass-card rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-legal-serif text-2xl sm:text-4xl font-bold text-[var(--text-primary)]">
            {lang === 'hi'
              ? 'मेरा अध्ययन कक्ष — बुकमार्क, निजी नोट्स एवं प्रगति'
              : 'My Legal Study Workspace'}
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            {lang === 'hi'
              ? 'आपके सेव किए गए अनुच्छेद, धाराएँ, निजी नोट्स और विषयवार प्रगति।'
              : 'Manage your bookmarked sections, personal exam notes, and subject-by-subject completion.'}
          </p>
        </div>

        <button
          type="button"
          onClick={exportNotesMarkdown}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--accent-teal-strong)] text-white text-xs font-bold shrink-0 cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>{lang === 'hi' ? 'नोट्स डाउनलोड (.md)' : 'Export Notes (.md)'}</span>
        </button>
      </div>

      {/* Subject-wise Mastery Grid */}
      <div className="glass-card rounded-2xl p-6 space-y-4">
        <h2 className="font-legal-serif text-xl font-bold text-[var(--text-primary)]">
          {lang === 'hi' ? 'विषयवार अध्ययन प्रगति' : 'Subject-Wise Completion'}
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {ALL_STATUTES.map((st) => {
            const total = ALL_PROVISIONS.filter((p) => p.statuteId === st.id).length;
            const done = ALL_PROVISIONS.filter(
              (p) => p.statuteId === st.id && studiedIds.includes(p.id)
            ).length;
            const pct = total > 0 ? Math.round((done / total) * 100) : 0;

            return (
              <div
                key={st.id}
                className="p-3.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] space-y-2"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[var(--text-primary)] truncate">
                    {st.shortName}
                  </span>
                  <span className="font-mono-code text-[var(--accent-teal)]">{pct}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-[var(--border-subtle)] overflow-hidden">
                  <div
                    className="h-full bg-[var(--accent-teal-strong)]"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="text-[11px] text-[var(--text-muted)]">
                  {done} / {total} blocks
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bookmarks List */}
      <div className="space-y-3">
        <h2 className="font-legal-serif text-xl font-bold text-[var(--text-primary)] flex items-center gap-2">
          <Bookmark className="w-5 h-5 text-[var(--accent-gold)]" />
          <span>
            {lang === 'hi'
              ? `बुकमार्क की गई धाराएँ (${bookmarkedProvisions.length})`
              : `Bookmarked Provisions (${bookmarkedProvisions.length})`}
          </span>
        </h2>

        {bookmarkedProvisions.length === 0 ? (
          <div className="glass-card rounded-2xl p-6 text-xs text-[var(--text-muted)]">
            {lang === 'hi'
              ? 'अभी कोई बुकमार्क नहीं है। किसी भी धारा पर "सेव करें / Bookmark" बटन दबाएँ।'
              : 'No bookmarked sections yet. Click "Bookmark" on any Article or Section while reading.'}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {bookmarkedProvisions.map((prov) => {
              const st = STATUTE_BY_ID[prov.statuteId];
              return (
                <div
                  key={prov.id}
                  className="glass-card rounded-2xl p-4 flex items-start justify-between gap-3"
                >
                  <div className="space-y-1">
                    <span className="font-mono-code text-xs text-[var(--accent-teal)] font-bold">
                      {prov.sectionLabel} · {st.shortName}
                    </span>
                    <h3 className="font-semibold text-sm text-[var(--text-primary)]">
                      {lang === 'hi' && prov.hindiTitle ? prov.hindiTitle : prov.title}
                    </h3>
                    <button
                      type="button"
                      onClick={() => onJumpToProvision(prov.statuteId, prov.id)}
                      className="inline-flex items-center gap-1 text-xs text-[var(--accent-gold)] hover:underline cursor-pointer pt-1"
                    >
                      <span>{lang === 'hi' ? 'धारा खोलें' : 'Read Section'}</span>
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleBookmark(prov.id)}
                    title="Remove Bookmark"
                    className="p-2 rounded-lg text-[var(--text-muted)] hover:text-rose-400 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Personal Notes List */}
      <div className="space-y-3">
        <h2 className="font-legal-serif text-xl font-bold text-[var(--text-primary)] flex items-center gap-2">
          <FileText className="w-5 h-5 text-[var(--accent-teal)]" />
          <span>
            {lang === 'hi'
              ? `मेरे निजी नोट्स (${notedEntries.length})`
              : `Personal Study Notes (${notedEntries.length})`}
          </span>
        </h2>

        {notedEntries.length === 0 ? (
          <div className="glass-card rounded-2xl p-6 text-xs text-[var(--text-muted)]">
            {lang === 'hi'
              ? 'अभी कोई निजी नोट नहीं लिखा गया है। किसी भी धारा के नीचे "निजी नोट / Add Note" पर क्लिक करें।'
              : 'No personal notes yet. Click "Add Note" inside any section in the Bare Acts Reader.'}
          </div>
        ) : (
          <div className="space-y-3">
            {notedEntries.map(([id, text]) => {
              const prov = ALL_PROVISIONS.find((p) => p.id === id);
              if (!prov) return null;
              const st = STATUTE_BY_ID[prov.statuteId];
              return (
                <div key={id} className="glass-card rounded-2xl p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-code text-xs font-bold text-[var(--accent-teal)]">
                      {prov.sectionLabel} ({st.shortName}) — {prov.title}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSaveNote(id, '')}
                      className="text-xs text-rose-400 hover:underline cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    value={text}
                    onChange={(e) => onSaveNote(id, e.target.value)}
                    className="w-full p-3 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-xs sm:text-sm text-[var(--text-primary)] focus:outline-none"
                  />
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
