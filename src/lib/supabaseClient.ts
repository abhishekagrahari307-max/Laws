import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { CLOUD_AUTH_STORAGE_KEY, SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from './supabaseConfig';

/**
 * Lazily created Supabase client. This module is only ever loaded through a
 * dynamic import, so the SDK never weighs down the offline-first core bundle.
 */
let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient {
  if (!client) {
    client = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
      auth: {
        flowType: 'pkce', // ?code=… — never collides with the app's #/hash routes
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        storageKey: CLOUD_AUTH_STORAGE_KEY,
      },
    });
  }
  return client;
}
