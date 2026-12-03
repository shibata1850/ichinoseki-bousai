import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  db: { schema: 'ichinoseki_bousai' },
  auth: {
    storageKey: 'client-sites-ichinoseki-bousai-auth',
    persistSession: true,
    autoRefreshToken: true,
  },
});
