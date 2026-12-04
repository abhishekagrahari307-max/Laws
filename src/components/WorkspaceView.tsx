import React, { useRef, useState } from 'react';
import {
  Bookmark,
  CalendarCheck2,
  CheckCircle2,
  Download,
  ExternalLink,
  FileCode2,
  FileText,
  Plus,
  Printer,
  RefreshCw,
  ShieldCheck,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  ALL_PROVISIONS,
  ALL_SMART_STUDY_CHAPTERS,
  ALL_STATUTES,
  STATUTE_BY_ID,
} from '../data';
import { LanguageMode, RevisionPlanItem, StatuteId } from '../types/legal';
import { runClearOfflineCache } from '../utils/pdfAdoptedHelpers';
import CloudSyncPanel from './CloudSyncPanel';
import { CLOUD_SYNC_ENABLED } from '../lib/featureFlags';
import {
  downloadStandaloneHtmlFile,
  exportAsPrintablePdf,
} from '../utils/printExport';
import {
  VidhiSanhitaBackupPayload,
  validateBackupJson,
} from '../utils/storageValidator';

interface WorkspaceViewProps {
  lang: LanguageMode;
  theme: 'dark' | 'light';
  bookmarks: string[];
  onToggleBookmark: (id: string) => void;
  studiedIds: string[];
  masteredCardIds: string[];
  bestQuizScore: number;
  wrongMcqIds: string[];
  notes: Record<string, string>;
  onSaveNote: (id: string, text: string) => void;
  revisionPlan: RevisionPlanItem[];
  onUpdateRevisionPlan: (next: RevisionPlanItem[]) => void;
  onRestoreBackup: (data: VidhiSanhitaBackupPayload) => void;
  onJumpToProvision: (statuteId: StatuteId, provisionId: string) => void;
}

export const WorkspaceView: React.FC<WorkspaceViewProps> = ({
  lang,
  theme,
  bookmarks,
  onToggleBookmark,
  studiedIds,
  masteredCardIds,
  bestQuizScore,
  wrongMcqIds,
  notes,
  onSaveNote,
  revisionPlan,
  onUpdateRevisionPlan,
  onRestoreBackup,
  onJumpToProvision,
}) => {
  const [planStatute, setPlanStatute] = useState<StatuteId>('railway');
  const [planTargetDate, setPlanTargetDate] = useState<string>('2026-12-10');
  const [backupStatus, setBackupStatus] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const bookmarkedProvisions = ALL_PROVISIONS.filter((p) => bookmarks.includes(p.id));
  const notedEntries = Object.entries(notes).filter(([, txt]) => txt.trim().length > 0);

  const exportNotesMarkdown = () => {
    const lines: string[] = [
      '# VidhiSanhita 2.0 — Personal Legal Study Notes & Bookmarks',
      `Exported on: ${new Date().toISOString().slice(0, 10)}`,
      '',
      '## Personal Section Notes',
    ];
    notedEntries.forEach(([id, text]) => {
      const prov = ALL_PROVISIONS.find((p) => p.id === id);
      if (prov) {
        const st = STATUTE_BY_ID[prov.statuteId];
        lines.push(`### ${st.shortName} — ${prov.sectionLabel}: ${prov.title}`);
        lines.push(text, '');
      }
    });
    lines.push('## Bookmarked Provisions');
    bookmarkedProvisions.forEach((p) => {
      lines.push(`- **${STATUTE_BY_ID[p.statuteId].shortName} (${p.sectionLabel})**: ${p.title}`);
    });
    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'vidhisanhita-legal-notes.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportNotesPdf = () => {
    const sections = [
      {
        heading: `Personal Section Notes (${notedEntries.length})`,
        paragraphs:
          notedEntries.length > 0
            ? notedEntries.map(([id, text]) => {
                const prov = ALL_PROVISIONS.find((p) => p.id === id);
                return prov
                  ? `[${STATUTE_BY_ID[prov.statuteId].shortName} · ${prov.sectionLabel}] ${prov.title}: ${text}`
                  : text;
              })
            : ['No personal notes recorded yet.'],
      },
      {
        heading: `Bookmarked Statutory Provisions (${bookmarkedProvisions.length})`,
        paragraphs:
          bookmarkedProvisions.length > 0
            ? bookmarkedProvisions.map(
                (p) =>
                  `${STATUTE_BY_ID[p.statuteId].shortName} — ${p.sectionLabel} (${p.title}): ${p.simplifiedPoints[0] || ''}`
              )
            : ['No bookmarked sections yet.'],
      },
    ];
    exportAsPrintablePdf(
      'VidhiSanhita 2.0 — Personal Legal Notes & Bookmarks',
      `Studied Sections: ${studiedIds.length}/${ALL_PROVISIONS.length} · Best Mock Score: ${bestQuizScore}%`,
      sections
    );
  };

  const handleDownloadBackupJson = () => {
    const payload: VidhiSanhitaBackupPayload = {
      version: '2.0',
      exportedAt: new Date().toISOString(),
      lang,
      theme,
      bookmarks,
      studiedIds,
      masteredFlashcards: masteredCardIds,
      bestQuizScore,
      wrongMcqIds,
      notes,
      revisionPlan,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vidhisanhita-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupStatus('Schema-validated JSON backup downloaded!');
  };

  const handleImportBackupFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const raw = typeof reader.result === 'string' ? reader.result : '';
      const result = validateBackupJson(raw);
      if (!result.valid || !result.data) {
        setBackupStatus(`Restore rejected: ${result.error}`);
      } else {
        onRestoreBackup(result.data);
        setBackupStatus('Workspace successfully validated & restored!');
      }
    };
    reader.readAsText(file);
  };

  const handleDownloadStandaloneHtml = () => {
    const bodyCards = ALL_SMART_STUDY_CHAPTERS.map(
      (ch) => `
      <section class="card">
        <span class="pill">${STATUTE_BY_ID[ch.statuteId]?.shortName || ch.statuteId}</span>
        <h2>${ch.chapterTitle}</h2>
        <p><em>${ch.hindiSubtitle}</em></p>
        <p>${ch.easyExplanation.hinglishSimpleExplain.join(' ')}</p>
        <p><strong>Real-Life Example:</strong> ${ch.easyExplanation.realLifeStory}</p>
        <ul>${ch.examTenPoints
          .slice(0, 5)
          .map(
            (p) =>
              `<li><strong>#${p.pointNumber}:</strong> ${p.examPoint} — <em>${p.memoryTrick}</em></li>`
          )
          .join('')}</ul>
      </section>`
    ).join('\n');

    const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>VidhiSanhita 2.0 — Standalone Offline Indian Laws Revision Edition</title>
<style>
  body { font-family: system-ui, -apple-system, sans-serif; background:#090d16; color:#f1f5f9; max-width:1040px; margin:0 auto; padding:28px 18px; line-height:1.65; }
  h1, h2 { font-family: Georgia, serif; color:#fbbf24; }
  .card { background:#111827; border:1px solid #1f2937; border-radius:16px; padding:20px; margin-bottom:18px; }
  .pill { display:inline-block; background:#0f766e; color:#fff; font-size:12px; font-weight:700; padding:3px 10px; border-radius:999px; }
</style>
</head>
<body>
  <h1>VidhiSanhita 2.0 (विधिसंहिता) — Complete Offline Revision Edition</h1>
  <p>Covers all 15 Core &amp; Departmental Indian Law Visual Chapters (EN / हिंदी / Hinglish). Works 100% offline in any browser.</p>
  ${bodyCards}
</body>
</html>`;
    downloadStandaloneHtmlFile('vidhisanhita-2.0-standalone-offline.html', html);
  };

  const addPlanItem = () => {
    const st = STATUTE_BY_ID[planStatute];
    const item: RevisionPlanItem = {
      id: `plan-${Date.now()}`,
      statuteId: planStatute,
      topicTitle: `${st.shortName} (${st.hindiTitle})`,
      targetDate: planTargetDate,
      completed: false,
      stage: 'Day 1',
    };
    onUpdateRevisionPlan([item, ...revisionPlan]);
  };

  const cycleStage = (id: string) => {
    const order: RevisionPlanItem['stage'][] = [
      'Day 1',
      'Day 3',
      'Day 7',
      'Day 21',
      'Completed',
    ];
    onUpdateRevisionPlan(
      revisionPlan.map((it) => {
        if (it.id !== id) return it;
        const nextIdx = (order.indexOf(it.stage) + 1) % order.length;
        const nextStage = order[nextIdx];
        return { ...it, stage: nextStage, completed: nextStage === 'Completed' };
      })
    );
  };

  return (
    <div className="space-y-7 pb-16">
      <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-legal-serif text-2xl sm:text-4xl font-bold text-[var(--text-primary)]">
              {lang === 'hi'
                ? 'मेरा अध्ययन कक्ष: प्रगति ट्रैकर, रिवीजन प्लानर, नोट्स एवं सुरक्षित बैकअप'
                : 'My Study Workspace: Progress, Revision Planner, PDF Notes & Backup'}
            </h1>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1">
              Studied <strong>{studiedIds.length}</strong>/{ALL_PROVISIONS.length} Sections · Mastered{' '}
              <strong>{masteredCardIds.length}</strong> Flashcards · Wrong-MCQ Bank:{' '}
              <strong>{wrongMcqIds.length}</strong>
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={exportNotesPdf}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--accent-gold-strong)] text-[var(--text-on-accent)] text-xs font-bold cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Export PDF Notes</span>
            </button>

            <button
              type="button"
              onClick={exportNotesMarkdown}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)] text-xs font-bold cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Notes (.md)</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadStandaloneHtml}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-xs font-bold text-[var(--text-primary)] cursor-pointer"
            >
              <FileCode2 className="w-4 h-4 text-[var(--accent-teal)]" />
              <span>Quick Reference (Offline .HTML)</span>
            </button>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[var(--bg-input)] border border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>
              <strong>Schema-Validated Local Storage Backup:</strong> Save or restore all bookmarks, notes, planner items &amp; scores securely across devices.
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleDownloadBackupJson}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--accent-teal-soft)] text-[var(--accent-teal)] text-xs font-bold cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Backup JSON</span>
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-xs font-bold text-[var(--text-primary)] cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Restore JSON</span>
            </button>

            <button
              type="button"
              onClick={async () => {
                await runClearOfflineCache();
                setBackupStatus(
                  lang === 'hi'
                    ? 'ऑफ़लाइन PWA कैश रीफ़्रेश हो गया (आपके नोट्स व बुकमार्क सुरक्षित हैं)।'
                    : 'Offline PWA cache refreshed cleanly — your bookmarks & notes remain intact!'
                );
                setTimeout(() => setBackupStatus(null), 3500);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] text-xs font-bold text-[var(--text-secondary)] hover:text-[var(--accent-teal)] cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{lang === 'hi' ? 'ऑफ़लाइन कैश रीफ़्रेश' : 'Refresh PWA Cache'}</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleImportBackupFile}
              className="hidden"
            />
          </div>
        </div>

        {backupStatus && (
          <div className="text-xs font-mono-code text-[var(--accent-gold)]">{backupStatus}</div>
        )}
      </div>

      {CLOUD_SYNC_ENABLED && <CloudSyncPanel lang={lang} />}

      {/* SPACED-REPETITION REVISION PLANNER */}
      <div className="glass-card rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2">
          <CalendarCheck2 className="w-5 h-5 text-[var(--accent-gold)]" />
          <h2 className="font-legal-serif text-xl font-bold text-[var(--text-primary)]">
            {lang === 'hi'
              ? 'स्मार्ट रिवीजन प्लानर (Day 1 → Day 3 → Day 7 → Day 21)'
              : 'Spaced-Repetition Revision Planner (Day 1 → Day 3 → Day 7 → Day 21 → Completed)'}
          </h2>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5">
          <select
            value={planStatute}
            onChange={(e) => setPlanStatute(e.target.value as StatuteId)}
            className="flex-1 px-3.5 py-2.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--text-primary)]"
          >
            {ALL_STATUTES.map((st) => (
              <option key={st.id} value={st.id}>
                L{st.level || 2}: {st.shortName} — {st.hindiTitle}
              </option>
            ))}
          </select>

          <input
            type="date"
            value={planTargetDate}
            onChange={(e) => setPlanTargetDate(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)]"
          />

          <button
            type="button"
            onClick={addPlanItem}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)] text-xs font-bold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Target</span>
          </button>
        </div>

        {revisionPlan.length === 0 ? (
          <p className="text-xs text-[var(--text-muted)]">
            Add any Statute above to schedule your Day 1 → Day 3 → Day 7 → Day 21 exam revision cycle.
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 gap-3">
            {revisionPlan.map((item) => (
              <div
                key={item.id}
                className="p-3.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] flex items-center justify-between gap-2"
              >
                <div>
                  <div className="text-xs font-bold text-[var(--text-primary)]">
                    {item.topicTitle}
                  </div>
                  <div className="text-[11px] font-mono-code text-[var(--text-muted)]">
                    Target: {item.targetDate}
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => cycleStage(item.id)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-mono-code font-bold cursor-pointer ${
                      item.completed
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : 'bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]'
                    }`}
                  >
                    {item.completed && <CheckCircle2 className="w-3 h-3 inline mr-1" />}
                    {item.stage}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateRevisionPlan(revisionPlan.filter((x) => x.id !== item.id))
                    }
                    className="p-1.5 text-[var(--text-muted)] hover:text-rose-400 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* SUBJECT-WISE MASTERY PROGRESS BARS */}
      <div className="glass-card rounded-2xl p-6 space-y-4">
        <h2 className="font-legal-serif text-xl font-bold text-[var(--text-primary)]">
          {lang === 'hi'
            ? 'सभी 21 अधिनियमों की अध्ययन प्रगति (Subject-Wise Progress)'
            : 'All 21 Statutes & Sectoral Compendia Progress'}
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {ALL_STATUTES.map((st) => {
            const total = ALL_PROVISIONS.filter((p) => p.statuteId === st.id).length;
            const done = ALL_PROVISIONS.filter(
              (p) => p.statuteId === st.id && studiedIds.includes(p.id)
            ).length;
            const pct = total > 0 ? Math.round((done / total) * 100) : 0;
            return (
              <div
                key={st.id}
                className="p-3 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] space-y-1.5"
              >
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-[var(--text-primary)] truncate">
                    L{st.level || 2} · {st.shortName}
                  </span>
                  <span className="font-mono-code text-[var(--accent-teal)]">
                    {done}/{total} ({pct}%)
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-[var(--bg-secondary)] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[var(--accent-teal)] to-[var(--accent-gold)]"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* BOOKMARKS & PERSONAL NOTES */}
      <div className="grid lg:grid-cols-2 gap-5">
        <div className="glass-card rounded-2xl p-6 space-y-3">
          <div className="flex items-center gap-2">
            <Bookmark className="w-4 h-4 text-[var(--accent-gold)]" />
            <h3 className="font-legal-serif text-lg font-bold text-[var(--text-primary)]">
              Bookmarked Sections ({bookmarkedProvisions.length})
            </h3>
          </div>
          {bookmarkedProvisions.length === 0 ? (
            <p className="text-xs text-[var(--text-muted)]">
              Click the Bookmark icon on any statutory section in the Reader to save it here.
            </p>
          ) : (
            <div className="space-y-2.5">
              {bookmarkedProvisions.map((p) => (
                <div
                  key={p.id}
                  className="p-3 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="font-mono-code text-xs text-[var(--accent-teal)]">
                      {STATUTE_BY_ID[p.statuteId].shortName} · {p.sectionLabel}
                    </div>
                    <div className="text-xs font-semibold text-[var(--text-primary)] truncate">
                      {p.title}
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => onJumpToProvision(p.statuteId, p.id)}
                      className="p-1.5 text-[var(--accent-teal)] cursor-pointer"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(p.id)}
                      className="p-1.5 text-rose-400 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="glass-card rounded-2xl p-6 space-y-3">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-[var(--accent-teal)]" />
            <h3 className="font-legal-serif text-lg font-bold text-[var(--text-primary)]">
              Personal Notes ({notedEntries.length})
            </h3>
          </div>
          {notedEntries.length === 0 ? (
            <p className="text-xs text-[var(--text-muted)]">
              Add personal notes inside any Bare Act section card and export them as PDF or Markdown anytime.
            </p>
          ) : (
            <div className="space-y-2.5">
              {notedEntries.map(([id, text]) => {
                const prov = ALL_PROVISIONS.find((p) => p.id === id);
                return (
                  <div
                    key={id}
                    className="p-3 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-code text-xs text-[var(--accent-gold)]">
                        {prov
                          ? `${STATUTE_BY_ID[prov.statuteId].shortName} · ${prov.sectionLabel}`
                          : id}
                      </span>
                      <button
                        type="button"
                        onClick={() => onSaveNote(id, '')}
                        className="text-rose-400 text-xs cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                    <p className="text-xs text-[var(--text-primary)] whitespace-pre-wrap">{text}</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
