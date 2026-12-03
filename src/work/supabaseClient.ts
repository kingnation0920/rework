import { createClient } from '@supabase/supabase-js';
import { hasSupabaseConfig } from './supabaseConfig';

const supabaseEnv = {
  VITE_SUPABASE_URL: import.meta.env.VITE_SUPABASE_URL,
  VITE_SUPABASE_ANON_KEY: import.meta.env.VITE_SUPABASE_ANON_KEY,
};

export const isSupabaseConfigured = hasSupabaseConfig(supabaseEnv);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseEnv.VITE_SUPABASE_URL!, supabaseEnv.VITE_SUPABASE_ANON_KEY!)
  : null;
