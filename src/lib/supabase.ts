import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { isSupabaseConfigured } from './supabase-config'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim()
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim()

/**
 * The public website can run before the Orca database is provisioned.
 * Keep the client unavailable until both public Supabase settings exist.
 * Private/authenticated routes must check isSupabaseConfigured before use.
 */
export { isSupabaseConfigured }

export const supabase = isSupabaseConfigured
    ? createClient(supabaseUrl!, supabaseAnonKey!)
    : (null as unknown as SupabaseClient)
