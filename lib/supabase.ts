import { createClient } from '@supabase/supabase-js';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? '';
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '';
const service = process.env.SUPABASE_SERVICE_ROLE_KEY ?? '';

// Browser client — uses anon key, relies on RLS
export const supabase = url && anon ? createClient(url, anon) : null;

// Admin client — service role, bypasses RLS, server only
export const supabaseAdmin =
  url && service
    ? createClient(url, service, {
        auth: { autoRefreshToken: false, persistSession: false },
      })
    : null;
