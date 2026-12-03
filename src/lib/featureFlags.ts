/**
 * Feature switches.
 *
 * CLOUD_SYNC_ENABLED — sign-in + private cloud sync (drafts & study data).
 * Parked for now: the code, tables and RLS policies stay in place, but the UI is
 * hidden and the Supabase project has sign-ups disabled. Flip to true (and
 * re-enable e-mail auth in Supabase) to launch it.
 *
 * ONLINE_SEARCH_ENABLED — public, read-only full-text search over the
 * VidhiSanhita reference index (no account needed; falls back silently offline).
 */
export const CLOUD_SYNC_ENABLED = false;
export const ONLINE_SEARCH_ENABLED = true;
