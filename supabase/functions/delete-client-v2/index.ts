Deno.serve(async (req) => {
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
  }

  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { userId } = await req.json()
    
    console.log('userId received:', userId)
    
    if (!userId) {
      return new Response(JSON.stringify({ error: 'userId é obrigatório' }), { 
        status: 400,
        headers: { 'Content-Type': 'application/json', ...corsHeaders }
      })
    }

    const SUPABASE_URL = Deno.env.get('SUPABASE_URL')!
    const SERVICE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!

    // Primeiro verificar se o cliente existe
    const checkRes = await fetch(`${SUPABASE_URL}/rest/v1/clientes?id=eq.${userId}`, {
      method: 'GET',
      headers: {
        'apikey': SERVICE_KEY,
        'Authorization': `Bearer ${SERVICE_KEY}`
      }
    })
    const checkResult = await checkRes.json()
    console.log('Check cliente:', checkResult)

    if (!checkResult || checkResult.length === 0) {
      return new Response(JSON.stringify({ error: 'Cliente não encontrado', userId }), { 
        status: 404,
        headers: { 'Content-Type': 'application/json', ...corsHeaders }
      })
    }

    // Deletar registros relacionados primeiro (manualmente para evitar problemas de FK)
    const relatedTables = [
      'projetos', 'contratos', 'manutencoes', 'payments', 'despesas',
      'cliente_social_profiles', 'social_posts', 'social_metrics', 
      'social_reports', 'cliente_social_briefing', 'orcamentos', 'recibos'
    ]

    for (const table of relatedTables) {
      try {
        await fetch(`${SUPABASE_URL}/rest/v1/${table}?client_id=eq.${userId}`, {
          method: 'DELETE',
          headers: {
            'apikey': SERVICE_KEY,
            'Authorization': `Bearer ${SERVICE_KEY}`,
            'Prefer': 'return=minimal'
          }
        })
      } catch (e) {
        console.log(`Erro ao deletar ${table}:`, e)
      }
    }

    // Agora deletar o cliente
    const deleteRes = await fetch(`${SUPABASE_URL}/rest/v1/clientes?id=eq.${userId}`, {
      method: 'DELETE',
      headers: {
        'apikey': SERVICE_KEY,
        'Authorization': `Bearer ${SERVICE_KEY}`,
        'Prefer': 'return=representation'
      }
    })

    console.log('Delete from clientes:', deleteRes.status)

    // Deletar do Auth
    const authRes = await fetch(`${SUPABASE_URL}/auth/v1/admin/users/${userId}`, {
      method: 'DELETE',
      headers: {
        'apikey': SERVICE_KEY,
        'Authorization': `Bearer ${SERVICE_KEY}`
      }
    })
    console.log('Delete from auth:', authRes.status)

    return new Response(JSON.stringify({ 
      success: true, 
      deleted: userId,
      dbStatus: deleteRes.status,
      authStatus: authRes.status
    }), {
      headers: { 'Content-Type': 'application/json', ...corsHeaders }
    })

    return new Response(JSON.stringify({ success: true }), {
      headers: { 'Content-Type': 'application/json', ...corsHeaders }
    })
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), { 
      status: 500,
      headers: { 'Content-Type': 'application/json', ...corsHeaders }
    })
  }
})