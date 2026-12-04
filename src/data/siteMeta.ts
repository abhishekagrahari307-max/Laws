/**
 * Lightweight site-wide constants shared by the app UI, the SEO pre-renderer and llms.txt.
 * Kept free of heavy data imports so the homepage bundle stays small.
 */
/** Canonical production origin (GitHub Pages is a mirror and points its canonicals here). */
export const SITE_ORIGIN = 'https://vidhisanhita-indian-laws.vercel.app';
export const SITE_NAME = 'VidhiSanhita';
export const SITE_TAGLINE = 'One Nation. One Legal Knowledge Platform.';
export const SITE_TAGLINE_HI = 'एक राष्ट्र। एक विधिक ज्ञान मंच।';
/** Date the legal content was last reviewed (shown on pages, used as sitemap lastmod). */
export const CONTENT_LAST_REVIEWED = '2026-12-02';
export const OFFICIAL_SOURCE = { name: 'India Code (Legislative Department, Govt. of India)', url: 'https://www.indiacode.nic.in/' };

/** "2 Dec 2026" style date for UI labels. */
export function formatReviewedDate(iso: string = CONTENT_LAST_REVIEWED, lang: 'en' | 'hi' = 'en'): string {
  const [y, m, d] = iso.split('-').map(Number);
  const en = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const hi = ['जनवरी', 'फ़रवरी', 'मार्च', 'अप्रैल', 'मई', 'जून', 'जुलाई', 'अगस्त', 'सितंबर', 'अक्टूबर', 'नवंबर', 'दिसंबर'];
  return `${d} ${(lang === 'hi' ? hi : en)[m - 1]} ${y}`;
}

/** Plain static pages served from public/ (listed in sitemap.xml alongside the pre-rendered routes). */
export const STATIC_PAGES: { path: string; title: string; priority: number }[] = [
  { path: 'about', title: 'About VidhiSanhita', priority: 0.4 },
  { path: 'contact', title: 'Contact Us', priority: 0.3 },
  { path: 'privacy', title: 'Privacy Policy & Advertising', priority: 0.3 },
  { path: 'disclaimer', title: 'Disclaimer', priority: 0.3 },
];

/** Footer / policy links to the static pages above (relative: the app always runs at the site root). */
export const SITE_INFO_LINKS: { href: string; en: string; hi: string }[] = [
  { href: 'about/', en: 'About VidhiSanhita', hi: 'हमारे बारे में' },
  { href: 'contact/', en: 'Contact Us', hi: 'संपर्क करें' },
  { href: 'privacy/', en: 'Privacy & Advertising Policy', hi: 'गोपनीयता व विज्ञापन नीति' },
  { href: 'disclaimer/', en: 'Disclaimer', hi: 'अस्वीकरण' },
];
