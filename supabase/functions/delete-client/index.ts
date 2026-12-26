Deno.serve(async (req) => {
  try {
    const { userId } = await req.json()
    
    if (!userId) {
      return new Response(JSON.stringify({ error: 'userId é obrigatório' }), { 
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      })
    }

    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!

    // Deletar registros relacionados (ignora erros se não existirem)
    await fetch(`${supabaseUrl}/rest/v1/projetos?client_id=eq.${userId}`, {
      method: 'DELETE',
      headers: { 'apikey': supabaseServiceKey, 'Authorization': `Bearer ${supabaseServiceKey}` }
    })
    await fetch(`${supabaseUrl}/rest/v1/contratos?client_id=eq.${userId}`, {
      method: 'DELETE',
      headers: { 'apikey': supabaseServiceKey, 'Authorization': `Bearer ${supabaseServiceKey}` }
    })
    await fetch(`${supabaseUrl}/rest/v1/manutencoes?client_id=eq.${userId}`, {
      method: 'DELETE',
      headers: { 'apikey': supabaseServiceKey, 'Authorization': `Bearer ${supabaseServiceKey}` }
    })
    await fetch(`${supabaseUrl}/rest/v1/clientes?id=eq.${userId}`, {
      method: 'DELETE',
      headers: { 'apikey': supabaseServiceKey, 'Authorization': `Bearer ${supabaseServiceKey}` }
    })
    
    // Deletar usuário do Auth via API
    const authRes = await fetch(`${supabaseUrl}/auth/v1/admin/users/${userId}`, {
      method: 'DELETE',
      headers: { 'apikey': supabaseServiceKey, 'Authorization': `Bearer ${supabaseServiceKey}` }
    })

    return new Response(JSON.stringify({ success: true, authStatus: authRes.status }), {
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 })
  }
})