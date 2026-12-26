import "jsr:@supabase/functions-js/edge-runtime.d.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.0'

Deno.serve(async (req: Request) => {
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
  }

  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { email, name, password, userId } = await req.json()

    if (!email || !password) {
      return new Response(JSON.stringify({ error: 'email e password são obrigatórios' }), { 
        status: 400,
        headers: { 'Content-Type': 'application/json', ...corsHeaders }
      })
    }

    const SUPABASE_URL = Deno.env.get('SUPABASE_URL')
    const SERVICE_KEY = Deno.env.get('SERVICE_ROLE_KEY')

    if (!SUPABASE_URL || !SERVICE_KEY) {
      return new Response(JSON.stringify({ error: 'Service key not configured' }), { 
        status: 500,
        headers: { 'Content-Type': 'application/json', ...corsHeaders }
      })
    }

    const supabaseAdmin = createClient(SUPABASE_URL, SERVICE_KEY, {
      auth: {
        autoRefreshToken: false,
        persistSession: false
      }
    })

    let targetUserId = userId;

    if (!targetUserId) {
      // Look up user by email to see if they already exist
      const { data: { users }, error: listError } = await supabaseAdmin.auth.admin.listUsers()
      if (listError) throw listError
      const existingUser = users.find((u) => u.email === email)
      if (existingUser) targetUserId = existingUser.id
    }

    if (targetUserId) {
      // Update existing user
      const { data, error } = await supabaseAdmin.auth.admin.updateUserById(targetUserId, {
        password,
        user_metadata: { name }
      })
      if (error) throw error
      return new Response(JSON.stringify({ userId: data.user.id, email: data.user.email, updated: true }), {
        headers: { 'Content-Type': 'application/json', ...corsHeaders }
      })
    } else {
      // Create new user
      const { data, error } = await supabaseAdmin.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
        user_metadata: { name }
      })
      if (error) throw error
      return new Response(JSON.stringify({ userId: data.user.id, email: data.user.email, created: true }), {
        headers: { 'Content-Type': 'application/json', ...corsHeaders }
      })
    }

  } catch (error: any) {
    return new Response(JSON.stringify({ error: error.message }), { 
      status: 500,
      headers: { 'Content-Type': 'application/json', ...corsHeaders }
    })
  }
})