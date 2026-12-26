const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim()
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim()

/** Public, lightweight configuration check that does not import the Supabase SDK. */
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)
