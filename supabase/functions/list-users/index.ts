Deno.serve(async (req) => {
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
  }

  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL')
  const supabaseKey = Deno.env.get('SERVICE_ROLE_KEY')

  console.log('URL:', supabaseUrl, 'Key exists:', !!supabaseKey)

  if (!supabaseUrl || !supabaseKey) {
    const keys = Deno.env.toObject()
    console.log('All env keys:', Object.keys(keys))
    return new Response(JSON.stringify({ error: 'Service key not configured', debug: Object.keys(Deno.env.toObject()) }), { 
      status: 500,
      headers: { 'Content-Type': 'application/json', ...corsHeaders }
    })
  }

  const response = await fetch(`${supabaseUrl}/auth/v1/admin/users`, {
    method: 'GET',
    headers: {
      'apikey': supabaseKey,
      'Authorization': `Bearer ${supabaseKey}`
    }
  })

  const users = await response.json()

  if (!response.ok) {
    return new Response(JSON.stringify({ error: { msg: 'Auth API error', details: users } }), { 
      status: response.status,
      headers: { 'Content-Type': 'application/json', ...corsHeaders }
    })
  }

  return new Response(JSON.stringify(users), {
    headers: { 'Content-Type': 'application/json', ...corsHeaders }
  })
})