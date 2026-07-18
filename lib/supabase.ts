import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY || '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';

// Browser-safe client (anon key)
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: { persistSession: false },
});

// Server-only admin client (service role key - bypasses RLS)
// Lazy-initialized to avoid build-time crash when env var is not set
let _adminClient: SupabaseClient | null = null;

export function getSupabaseAdmin(): SupabaseClient {
  if (!_adminClient) {
    const key = supabaseServiceKey || supabaseAnonKey;
    if (!supabaseUrl || !key) {
      throw new Error('Supabase URL and Key are required for admin operations');
    }
    _adminClient = createClient(supabaseUrl, key, {
      auth: { persistSession: false },
    });
  }
  return _adminClient;
}

// Backward compat — use getter so it only initializes on first access
export const supabaseAdmin = new Proxy({} as SupabaseClient, {
  get(_target, prop) {
    return Reflect.get(getSupabaseAdmin(), prop);
  },
});
