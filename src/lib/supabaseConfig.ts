/**
 * Public Supabase connection details for VidhiSanhita Cloud Sync.
 *
 * The publishable key is designed to be shipped to browsers: every table is
 * protected by Row Level Security (reference data = read-only, user data =
 * owner-only). Override with VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY.
 * Never put a secret / service_role key here.
 */
const env: Partial<ImportMetaEnv> = import.meta.env ?? {};

export const SUPABASE_URL: string = (env.VITE_SUPABASE_URL as string | undefined) || 'https://ydweyyyfqzdphoempogu.supabase.co';
export const SUPABASE_PUBLISHABLE_KEY: string =
  (env.VITE_SUPABASE_ANON_KEY as string | undefined) || 'sb_publishable_GMiXVwlFnqUinavUdfy0wA_9AFXWAqN';

/** Where auth e-mails send the user back to (must be in the project's redirect allow-list). */
export function authRedirectUrl(): string {
  if (typeof window === 'undefined') return 'https://vidhisanhita-indian-laws.vercel.app/';
  return `${window.location.origin}/`;
}

export const CLOUD_AUTH_STORAGE_KEY = 'laws_cloud_auth';

/** True when the URL carries a PKCE auth code (or auth error) from a magic-link e-mail. */
export function hasAuthCodeInUrl(): boolean {
  if (typeof window === 'undefined') return false;
  const q = new URLSearchParams(window.location.search);
  return q.has('code') || q.has('error_description');
}
