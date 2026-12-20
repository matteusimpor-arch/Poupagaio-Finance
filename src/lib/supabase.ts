import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

const hasValidSupabaseUrl =
  /^https:\/\/[a-z0-9.-]+\.supabase\.co\/?$/.test(supabaseUrl) ||
  /^https:\/\/[a-z0-9.-]+\.supabase\.in\/?$/.test(supabaseUrl);

export const isSupabaseConfigured = (): boolean => {
  return hasValidSupabaseUrl && Boolean(supabaseAnonKey);
};

export const supabase: SupabaseClient | null = isSupabaseConfigured()
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;



