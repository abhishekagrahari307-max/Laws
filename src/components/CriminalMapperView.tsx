import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Search, Sparkles } from 'lucide-react';
import { ALL_CRIMINAL_MAPPINGS } from '../data';
import { AppView, GazetteIpcBnsEntry, LanguageMode, StatuteId } from '../types/legal';
import { loadGazetteIpcBnsMap } from '../utils/lawSearch';

interface CriminalMapperViewProps {
  lang: LanguageMode;
  onNavigate: (view: AppView, statute?: StatuteId | 'all') => void;
}

export const CriminalMapperView: React.FC<CriminalMapperViewProps> = ({
  lang,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');
  const [codeFilter, setCodeFilter] = useState<
    'ALL' | 'CrPC-BNSS' | 'IPC-BNS' | 'IEA-BSA' | 'SECTORAL-REFORM' | 'GAZETTE-IPC-BNS'
  >('ALL');
  const [gazetteMap, setGazetteMap] = useState<GazetteIpcBnsEntry[]>([]);

  useEffect(() => {
    loadGazetteIpcBnsMap().then(setGazetteMap).catch(() => {});
  }, []);

  const filteredGazette = useMemo(() => {
    if (codeFilter !== 'ALL' && codeFilter !== 'IPC-BNS' && codeFilter !== 'GAZETTE-IPC-BNS') {
      return [];
    }
    const q = query.trim().toLowerCase();
    if (!q) return codeFilter === 'GAZETTE-IPC-BNS' ? gazetteMap : gazetteMap.slice(0, 18);
    return gazetteMap.filter((g) =>
      [g.oldSection, g.newSection, g.category, g.notes].join(' ').toLowerCase().includes(q)
    );
  }, [codeFilter, gazetteMap, query]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_CRIMINAL_MAPPINGS.filter((m) => {
      if (codeFilter !== 'ALL' && m.codePair !== codeFilter) return false;
      if (!q) return true;
      return [
        m.oldAct,
        m.oldSection,
        m.newAct,
        m.newSection,
        m.topic,
        m.hindiTopic || '',
        m.summaryOfChange,
        m.hindiSummary || '',
        m.practicalImpact,
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [query, codeFilter]);

  return (
    <div className="space-y-6 pb-16">
      {/* Header */}
      <div className="glass-card rounded-2xl p-6 space-y-3">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[var(--accent-teal-soft)] text-[var(--accent-teal)] text-xs font-mono-code font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Effective 1 July 2024 · Three New Criminal Sanhitas</span>
        </div>
        <h1 className="font-legal-serif text-2xl sm:text-4xl font-bold text-[var(--text-primary)]">
          {lang === 'hi'
            ? 'पुरानी ↔ नई दंड संहिता धारा रूपांतरण (CrPC→BNSS · IPC→BNS · IEA→BSA)'
            : lang === 'en'
            ? 'Old ↔ New Criminal Law Section Converter & Reform Analyzer'
            : 'Old ↔ New Criminal Law Mapper · पुरानी व नई धारा तुलना'}
        </h1>
        <p className="text-sm text-[var(--text-secondary)]">
          {lang === 'hi'
            ? 'पुरानी धारा (जैसे 154, 438, 144, 302, 420, 65B) या नई धारा (173, 482, 163, 103, 318, 63) टाइप करें और सटीक बदलाव समझें।'
            : 'Type any old CrPC / IPC / Evidence Act section (e.g., 154, 438, 144, 302, 420, 65B) or new BNSS / BNS / BSA section to inspect exact statutory changes.'}
        </p>

        {/* Quick Preset Chips */}
        <div className="flex flex-wrap gap-2 pt-1">
          {['154', '438', '144', '167', '302', '420', '124A', '65B', 'Zero FIR', 'Lynching', 'Snatching'].map(
            (chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => setQuery(chip === query ? '' : chip)}
                className={`font-mono-code text-xs px-2.5 py-1 rounded-lg border transition cursor-pointer ${
                  query === chip
                    ? 'bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)] border-transparent'
                    : 'bg-[var(--bg-input)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                }`}
              >
                {chip}
              </button>
            )
          )}
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[var(--accent-teal)] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'hi'
                ? 'पुरानी या नई धारा खोजें (जैसे 154, 173, 302, 103, 420, 65B, जमानत)...'
                : 'Search old section, new section, or topic (e.g., 154, 173, 302, 438, 65B, Bail)...'
            }
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)] focus:border-[var(--border-strong)] focus:outline-none text-sm text-[var(--text-primary)]"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto">
          {(
            [
              { id: 'ALL', label: 'All Reforms' },
              { id: 'CrPC-BNSS', label: 'CrPC → BNSS' },
              { id: 'IPC-BNS', label: 'IPC → BNS' },
              { id: 'GAZETTE-IPC-BNS', label: '86-Row IPC→BNS Table' },
              { id: 'IEA-BSA', label: 'IEA → BSA' },
              { id: 'SECTORAL-REFORM', label: 'Sectoral Repeals & New Acts' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCodeFilter(tab.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition cursor-pointer border ${
                codeFilter === tab.id
                  ? 'bg-[var(--accent-teal-strong)] text-[var(--text-on-accent)] border-transparent'
                  : 'bg-[var(--bg-input)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Mapping Cards */}
      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map((item) => {
          const targetStatute: StatuteId =
            item.codePair === 'CrPC-BNSS'
              ? 'bnss'
              : item.codePair === 'IPC-BNS'
              ? 'bns'
              : item.codePair === 'IEA-BSA'
              ? 'bsa'
              : item.newAct.includes('Vayuyan')
              ? 'aviation'
              : item.newAct.includes('Medical')
              ? 'health-medical'
              : item.newAct.includes('Labour')
              ? 'env-edu-labour'
              : item.newAct.includes('DPDP')
              ? 'cyber-ip'
              : item.newAct.includes('Consumer')
              ? 'consumer-rti-cyber'
              : 'property';

          return (
            <div key={item.id} className="glass-card rounded-2xl p-5 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                {/* Old -> New Conversion Banner */}
                <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-[var(--bg-input)] border border-[var(--border-subtle)]">
                  <div>
                    <div className="text-[10px] font-mono-code text-[var(--text-muted)]">
                      {item.oldAct}
                    </div>
                    <div className="font-mono-code text-sm font-bold text-rose-400">
                      {item.oldSection}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[var(--accent-gold)] shrink-0" />
                  <div className="text-right">
                    <div className="text-[10px] font-mono-code text-[var(--text-muted)]">
                      {item.newAct}
                    </div>
                    <div className="font-mono-code text-sm font-bold text-[var(--accent-teal)]">
                      {item.newSection}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono-code px-2 py-0.5 rounded bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] font-semibold">
                    {item.changeType}
                  </span>
                  <button
                    type="button"
                    onClick={() => onNavigate('reader', targetStatute)}
                    className="text-xs text-[var(--accent-teal)] hover:underline cursor-pointer font-medium"
                  >
                    {lang === 'hi' ? 'संहिता में पढ़ें →' : 'Open Statute →'}
                  </button>
                </div>

                <div>
                  {lang !== 'hi' && (
                    <h3 className="font-legal-serif text-lg font-bold text-[var(--text-primary)]">
                      {item.topic}
                    </h3>
                  )}
                  {(lang === 'hi' || lang === 'bilingual') && item.hindiTopic && (
                    <p
                      className={`font-hindi font-bold ${
                        lang === 'hi'
                          ? 'text-base text-[var(--text-primary)]'
                          : 'text-xs text-[var(--accent-gold)] mt-0.5'
                      }`}
                    >
                      {item.hindiTopic}
                    </p>
                  )}
                </div>

                {lang !== 'hi' && (
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {item.summaryOfChange}
                  </p>
                )}
                {(lang === 'hi' || lang === 'bilingual') && item.hindiSummary && (
                  <p className="text-xs sm:text-sm font-hindi text-[var(--text-secondary)] leading-relaxed">
                    {item.hindiSummary}
                  </p>
                )}
              </div>

              <div className="pt-3 border-t border-[var(--border-subtle)] text-xs text-[var(--text-muted)]">
                <strong className="text-[var(--text-primary)]">
                  {lang === 'hi' ? 'व्यावहारिक प्रभाव: ' : 'Practical Impact: '}
                </strong>
                {lang === 'hi' && item.hindiImpact
                  ? item.hindiImpact
                  : lang === 'bilingual' && item.hindiImpact
                  ? `${item.practicalImpact} · ${item.hindiImpact}`
                  : item.practicalImpact}
              </div>
            </div>
          );
        })}
      </div>

      {/* Official Gazette IPC -> BNS Quick Reference Table (86 Core Penal Sections) */}
      {filteredGazette.length > 0 && (
        <div className="glass-card rounded-2xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-legal-serif text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                IPC 1860 → BNS 2023 Rapid Lookup Table ({gazetteMap.length} Core Sections)
              </h2>
              <p className="text-xs text-[var(--text-muted)]">
                Covers Abetment, Conspiracy, Homicide, Hurt, Women &amp; Child Offences, Theft, Robbery, Cheating, Forgery &amp; Defamation. Section numbers checked against the NCRB / BPR&amp;D IPC–BNS correspondence tables and the BNS text on India Code (last reviewed 2 Dec 2026). Always confirm the sub-section in the official text.
              </p>
            </div>
            {codeFilter !== 'GAZETTE-IPC-BNS' && (
              <button
                type="button"
                onClick={() => setCodeFilter('GAZETTE-IPC-BNS')}
                className="text-xs font-semibold text-[var(--accent-teal)] hover:underline cursor-pointer"
              >
                Show All {gazetteMap.length} Rows →
              </button>
            )}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] text-[var(--text-muted)] font-mono-code text-[11px] uppercase">
                  <th className="py-2 pr-3">Old IPC 1860</th>
                  <th className="py-2 px-3">New BNS 2023</th>
                  <th className="py-2 px-3">Category</th>
                  <th className="py-2 pl-3">Change Note</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {filteredGazette.map((row) => (
                  <tr key={`${row.oldSection}-${row.newSection}`} className="hover:bg-[var(--bg-card-hover)]">
                    <td className="py-2.5 pr-3 font-mono-code font-bold text-rose-400 whitespace-nowrap">
                      {row.oldSection}
                    </td>
                    <td className="py-2.5 px-3 font-mono-code font-bold text-[var(--accent-teal)] whitespace-nowrap">
                      {row.newSection}
                    </td>
                    <td className="py-2.5 px-3 text-[var(--accent-gold)] whitespace-nowrap">
                      {row.category}
                    </td>
                    <td className="py-2.5 pl-3 text-[var(--text-secondary)]">
                      {row.notes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
