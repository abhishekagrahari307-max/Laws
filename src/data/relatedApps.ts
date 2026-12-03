/**
 * Sister apps by the same author, cross-linked from VidhiSanhita.
 * Each app has a primary (Vercel) URL and a GitHub Pages mirror.
 */
export interface RelatedApp {
  id: string;
  en: string;
  hi: string;
  descEn: string;
  descHi: string;
  primaryUrl: string;
  mirrorUrl: string;
}

export const BHARAT_GST_BILLING: RelatedApp = {
  id: 'bharat-gst-free-billing',
  en: 'Bharat GST Free Billing',
  hi: 'भारत GST फ्री बिलिंग',
  descEn: '100% free GST billing & invoicing — no login, works offline. Pairs with the Tax & GST drafts here.',
  descHi: '100% मुफ़्त GST बिलिंग व इनवॉइस — बिना लॉगिन, ऑफ़लाइन। यहाँ के कर व GST प्रारूपों के साथ उपयोगी।',
  primaryUrl: 'https://bharat-gst-free-billing.vercel.app/',
  mirrorUrl: 'https://abhishekagrahari307-max.github.io/Bharat-GST-Free-Billing/',
};

/** VidhiSanhita's own Legal Drafting Studio deep links (for sharing / sister apps). */
export const VIDHI_DRAFT_LINKS = {
  primaryUrl: 'https://vidhisanhita-indian-laws.vercel.app/#/draft-studio',
  mirrorUrl: 'https://abhishekagrahari307-max.github.io/Laws/#/draft-studio',
} as const;

export const RELATED_APPS: RelatedApp[] = [BHARAT_GST_BILLING];
