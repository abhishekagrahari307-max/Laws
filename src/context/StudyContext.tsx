import React, { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { LanguageMode, RevisionPlanItem, UserMode } from '../types/legal';
import { VidhiSanhitaBackupPayload } from '../utils/storageValidator';

interface StudyContextValue {
  lang: LanguageMode;
  setLang: (lang: LanguageMode) => void;
  userMode: UserMode;
  setUserMode: (mode: UserMode) => void;
  theme: 'dark' | 'light';
  setTheme: (val: 'dark' | 'light' | ((prev: 'dark' | 'light') => 'dark' | 'light')) => void;
  toggleTheme: () => void;
  bookmarks: string[];
  toggleBookmark: (id: string) => void;
  studiedIds: string[];
  toggleStudied: (id: string) => void;
  notes: Record<string, string>;
  saveNote: (id: string, text: string) => void;
  masteredFlashcards: string[];
  toggleMasteredFlashcard: (id: string) => void;
  bestQuizScore: number;
  setBestQuizScore: (score: number) => void;
  wrongMcqIds: string[];
  recordWrongMcq: (id: string) => void;
  resolveWrongMcq: (id: string) => void;
  revisionPlan: RevisionPlanItem[];
  setRevisionPlan: (plan: RevisionPlanItem[]) => void;
  restoreBackup: (data: VidhiSanhitaBackupPayload) => void;
}

const StudyContext = createContext<StudyContextValue | null>(null);

export const StudyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useLocalStorage<LanguageMode>('laws_lang_mode', 'bilingual');
  const [userMode, setUserMode] = useLocalStorage<UserMode>('laws_user_mode', 'student');
  const [theme, setTheme] = useLocalStorage<'dark' | 'light'>('laws_theme', 'dark');
  const [bookmarks, setBookmarks] = useLocalStorage<string[]>('laws_bookmarks', []);
  const [studiedIds, setStudiedIds] = useLocalStorage<string[]>('laws_studied_ids', []);
  const [notes, setNotes] = useLocalStorage<Record<string, string>>('laws_notes', {});
  const [masteredFlashcards, setMasteredFlashcards] = useLocalStorage<string[]>(
    'laws_mastered_fc',
    []
  );
  const [bestQuizScore, setBestQuizScore] = useLocalStorage<number>('laws_best_mcq', 0);
  const [wrongMcqIds, setWrongMcqIds] = useLocalStorage<string[]>('laws_wrong_mcqs', []);
  const [revisionPlan, setRevisionPlan] = useLocalStorage<RevisionPlanItem[]>(
    'laws_revision_plan',
    []
  );

  const toggleIdInList = (
    setter: (val: string[] | ((prev: string[]) => string[])) => void,
    id: string
  ) => {
    setter((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const saveNote = (id: string, text: string) => {
    setNotes((prev) => {
      const next = { ...prev };
      if (!text) delete next[id];
      else next[id] = text;
      return next;
    });
  };

  const restoreBackup = (data: VidhiSanhitaBackupPayload) => {
    setLang(data.lang);
    setTheme(data.theme);
    setBookmarks(data.bookmarks);
    setStudiedIds(data.studiedIds);
    setMasteredFlashcards(data.masteredFlashcards);
    setBestQuizScore(data.bestQuizScore);
    setWrongMcqIds(data.wrongMcqIds);
    setNotes(data.notes);
    setRevisionPlan(data.revisionPlan);
  };

  return (
    <StudyContext.Provider
      value={{
        lang,
        setLang,
        userMode,
        setUserMode,
        theme,
        setTheme,
        toggleTheme: () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')),
        bookmarks,
        toggleBookmark: (id) => toggleIdInList(setBookmarks, id),
        studiedIds,
        toggleStudied: (id) => toggleIdInList(setStudiedIds, id),
        notes,
        saveNote,
        masteredFlashcards,
        toggleMasteredFlashcard: (id) => toggleIdInList(setMasteredFlashcards, id),
        bestQuizScore,
        setBestQuizScore,
        wrongMcqIds,
        recordWrongMcq: (id) =>
          setWrongMcqIds((prev) => (prev.includes(id) ? prev : [...prev, id])),
        resolveWrongMcq: (id) => setWrongMcqIds((prev) => prev.filter((x) => x !== id)),
        revisionPlan,
        setRevisionPlan,
        restoreBackup,
      }}
    >
      {children}
    </StudyContext.Provider>
  );
};

export function useStudyContext(): StudyContextValue {
  const ctx = useContext(StudyContext);
  if (!ctx) {
    throw new Error('useStudyContext must be used inside StudyProvider');
  }
  return ctx;
}
