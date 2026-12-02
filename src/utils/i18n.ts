import { LanguageMode } from '../types/legal';

export function t(lang: LanguageMode, en: string, hi?: string): string {
  if (!hi) return en;
  if (lang === 'en') return en;
  if (lang === 'hi') return hi;
  return `${en} · ${hi}`;
}

export function primaryText(lang: LanguageMode, en: string, hi?: string): string {
  if (!hi) return en;
  return lang === 'hi' ? hi : en;
}

export const UI_LABELS = {
  brandSub: {
    en: 'Indian Laws, Acts & Constitutional Compendium',
    hi: 'भारतीय विधि, अधिनियम एवं संवैधानिक संहिता',
    bilingual: 'Indian Laws & Acts Compendium · भारतीय विधि संहिता',
  },
  searchPlaceholder: {
    en: 'Search Articles, BNSS/BNS, Contract Act, Sale of Goods, Cases, Maxims... (Ctrl+K)',
    hi: 'अनुच्छेद, BNSS/BNS, संविदा, माल विक्रय, केस लॉ, सूत्र खोजें... (Ctrl+K)',
    bilingual: 'Search Laws, Articles, BNSS, Contract, SOGA... / कानून व धाराएँ खोजें (Ctrl+K)',
  },
  nav: {
    landing: { en: 'Home & Dashboard', hi: 'मुख्य पृष्ठ एवं डैशबोर्ड', bilingual: 'Home · मुख्य पटल' },
    'smart-study': { en: 'Visual Notes & Tricks', hi: 'विज़ुअल नोट्स · ट्रिक्स (Hinglish)', bilingual: 'Visual Notes & Tricks · स्टिकी नोट्स' },
    reader: { en: 'Bare Acts & Laws', hi: 'सभी अधिनियम एवं धाराएँ', bilingual: 'Laws & Acts · अधिनियम' },
    mapper: { en: 'CrPC/IPC → BNSS/BNS', hi: 'पुरानी ↔ नई दंड संहिता', bilingual: 'Old ↔ New Mapper · धारा रूपांतरण' },
    'constitution-explorer': { en: 'Constitution Explorer', hi: 'संविधान दर्पण (भाग/अनुसूची)', bilingual: 'Constitution · संविधान दर्पण' },
    cases: { en: 'Landmark Judgments', hi: 'ऐतिहासिक न्यायिक निर्णय', bilingual: 'Case Laws · प्रमुख निर्णय' },
    comparisons: { en: 'Legal Distinctions', hi: 'प्रमुख विधिक अंतर', bilingual: 'Distinctions · विधिक अंतर' },
    maxims: { en: 'Legal Maxims', hi: 'विधिक सूत्र (लैटिन)', bilingual: 'Maxims · विधिक सूत्र' },
    flashcards: { en: '3D Flashcards', hi: '3D फ्लैशकार्ड अभ्यास', bilingual: 'Flashcards · फ्लैशकार्ड' },
    mcq: { en: 'MCQ Test Engine', hi: 'MCQ प्रश्नोत्तरी परीक्षा', bilingual: 'MCQ Test · प्रश्नोत्तरी' },
    workspace: { en: 'Saved & Notes', hi: 'बुकमार्क एवं मेरे नोट्स', bilingual: 'Workspace · सेव व नोट्स' },
  },
} as const;

export function labelOf<K extends keyof typeof UI_LABELS.nav>(
  key: K,
  lang: LanguageMode
): string {
  return UI_LABELS.nav[key][lang];
}
