/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL?: string;
  readonly VITE_SUPABASE_ANON_KEY?: string;
  // Optional AI provider (OpenAI-compatible). If unset, Commerce Helper runs
  // with a built-in deterministic assistant so the app works fully offline.
  readonly VITE_AI_BASE_URL?: string;
  readonly VITE_AI_API_KEY?: string;
  readonly VITE_AI_MODEL?: string;
  // Ads (Google AdSense / Grow.sh / Media.net). Off by default.
  readonly VITE_ADS_ENABLED?: string;
  readonly VITE_ADS_CLIENT_ID?: string;
  readonly VITE_ADS_SITE_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
