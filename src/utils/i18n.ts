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
    en: 'Complete Indian Laws, Govt Services & Offline Legal Encyclopedia',
    hi: 'संपूर्ण भारतीय विधि, सरकारी सेवाएँ एवं ऑफलाइन विश्वकोश',
    bilingual: 'Indian Laws & Citizen Services · संपूर्ण विधि विश्वकोश',
  },
  searchPlaceholder: {
    en: 'Search Constitution, BNSS, Railway, Parivahan, Banking, Contract, Cases... (Ctrl+K)',
    hi: 'संविधान, BNSS, रेलवे, परिवहन, बैंकिंग, संविदा, केस लॉ खोजें... (Ctrl+K)',
    bilingual: 'Search All Laws, Railway, Parivahan, BNSS, Cases... / सभी कानून खोजें (Ctrl+K)',
  },
  nav: {
    landing: { en: '4-Level Encyclopedia Hub', hi: 'मुख्य पटल एवं 4-स्तरीय संहिता', bilingual: 'Home · 4-Level Hub' },
    'ai-assistant': { en: 'Smart Study Assistant (Offline)', hi: 'स्मार्ट अध्ययन सहायक (ऑफलाइन)', bilingual: 'Smart Assistant · अध्ययन सहायक' },
    'smart-study': { en: 'Visual Notes & 10 Tricks', hi: 'विज़ुअल स्टिकी नोट्स व ट्रिक्स', bilingual: 'Visual Notes · स्टिकी नोट्स' },
    reader: { en: 'Central & Sectoral Laws', hi: 'केंद्रीय एवं विभागीय अधिनियम', bilingual: 'All Laws Reader · अधिनियम' },
    mapper: { en: 'Old ↔ New Law Mapper', hi: 'पुराने ↔ नए कानून रूपांतरण', bilingual: 'Old ↔ New Mapper · रूपांतरण' },
    'constitution-explorer': { en: 'Constitution Explorer', hi: 'संविधान दर्पण (भाग/अनुसूची)', bilingual: 'Constitution · संविधान दर्पण' },
    'railway-parivahan': { en: 'Railway & Parivahan Hub', hi: 'रेलवे एवं परिवहन विधि केंद्र', bilingual: 'Railway & Parivahan · रेल/सड़क' },
    'citizen-gov-hub': { en: 'Citizen, Rules, Calc & States', hi: 'नागरिक सेवा, नियम, गणना व राज्य', bilingual: 'Citizen, Calc & States · नागरिक केंद्र' },
    judiciary: { en: 'Judiciary Explorer', hi: 'न्यायपालिका दर्पण', bilingual: 'Judiciary · न्यायपालिका' },
    'draft-studio': { en: 'Legal Drafting Studio', hi: 'विधिक प्रारूपण स्टूडियो', bilingual: 'Drafting Studio · प्रारूपण स्टूडियो' },
    drafts: { en: 'Legal Draft & Notice Generator', hi: 'आरटीआई व कानूनी नोटिस जनरेटर', bilingual: 'Draft Generator · ड्राफ्ट जनरेटर' },
    cases: { en: 'Landmark Judgments', hi: 'ऐतिहासिक न्यायिक निर्णय', bilingual: 'Case Laws · प्रमुख निर्णय' },
    dictionary: { en: 'Legal Dictionary', hi: 'विधिक शब्दकोश (A–Z)', bilingual: 'Legal Dictionary · शब्दकोश' },
    comparisons: { en: 'Section Comparisons', hi: 'विधिक अंतर एवं तुलना', bilingual: 'Comparisons · विधिक अंतर' },
    maxims: { en: 'Legal Maxims', hi: 'विधिक सूत्र (लैटिन)', bilingual: 'Maxims · विधिक सूत्र' },
    flashcards: { en: '3D Flashcards', hi: '3D फ्लैशकार्ड अभ्यास', bilingual: 'Flashcards · फ्लैशकार्ड' },
    mcq: { en: 'Mock Tests, PYQ & Mistakes', hi: 'मॉक टेस्ट, PYQ एवं त्रुटि अभ्यास', bilingual: 'Mock & PYQ Tests · परीक्षा' },
    workspace: { en: 'Workspace, Planner & Backup', hi: 'नोट्स, रिवीजन प्लानर व बैकअप', bilingual: 'Workspace & Planner · अध्ययन कक्ष' },
  },
} as const;

export function labelOf<K extends keyof typeof UI_LABELS.nav>(
  key: K,
  lang: LanguageMode
): string {
  return UI_LABELS.nav[key][lang];
}
