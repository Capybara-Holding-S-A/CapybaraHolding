import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY')!

interface DomainExpiry {
  adminEmail: string
  domainName: string
  expiryDate: string
  registrar: string
  companyName: string
  companyEmail: string
  daysUntilExpiry: number
}

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { adminEmail, domainName, expiryDate, registrar, companyName, companyEmail, daysUntilExpiry }: DomainExpiry = await req.json()

    const formattedDate = new Date(expiryDate + 'T00:00:00').toLocaleDateString('pt-BR')
    
    const urgency = daysUntilExpiry <= 7 ? '🔴 URGENTE' : daysUntilExpiry <= 30 ? '🟠Atenção' : 'ℹ️ Info'
    const urgencyColor = daysUntilExpiry <= 7 ? '#e53e3e' : daysUntilExpiry <= 30 ? '#dd6b20' : '#3182ce'

    const emailHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Alerta de Domínio</title>
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #f8f9fa; margin: 0; padding: 20px;">
    <div style="max-width: 600px; margin: 0 auto; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.08);">
      <div style="background: ${urgencyColor}; padding: 30px; text-align: center;">
        <h1 style="color: white; margin: 0; font-size: 24px;">${urgency} Domínio Expirando</h1>
      </div>
      <div style="padding: 30px;">
        <p style="color: #333; font-size: 16px; line-height: 1.6;">
          O domínio <strong style="color: ${urgencyColor}; font-size: 18px;">${domainName}</strong> está prestes a expirar!
        </p>
        <div style="background: #f8f9fa; border-radius: 8px; padding: 20px; margin: 20px 0;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 10px 0; color: #666; border-bottom: 1px solid #eee;"><strong>Domínio:</strong></td>
              <td style="padding: 10px 0; color: #333; border-bottom: 1px solid #eee; text-align: right; font-size: 16px;">${domainName}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; color: #666; border-bottom: 1px solid #eee;"><strong>Vencimento:</strong></td>
              <td style="padding: 10px 0; color: ${urgencyColor}; font-weight: bold; text-align: right;">${formattedDate}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; color: #666; border-bottom: 1px solid #eee;"><strong>Registrador:</strong></td>
              <td style="padding: 10px 0; color: #333; text-align: right;">${registrar || 'Não informado'}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; color: #666;"><strong>Dias Restantes:</strong></td>
              <td style="padding: 10px 0; color: ${urgencyColor}; font-size: 20px; font-weight: bold; text-align: right;">${daysUntilExpiry} dias</td>
            </tr>
          </table>
        </div>
        ${daysUntilExpiry <= 30 ? `
        <div style="background: #fffaf0; border-left: 4px solid ${urgencyColor}; padding: 15px; margin: 20px 0; border-radius: 0 8px 8px 0;">
          <p style="color: #744210; margin: 0; font-size: 14px;">
            ⚠️ <strong>Recomendação:</strong> Renove o domínio o quanto antes para evitar perda do mesmo.
          </p>
        </div>
        ` : ''}
        <p style="margin-top: 30px; color: #999; font-size: 12px;">
          — ${companyName}<br>
          ${companyEmail}
        </p>
      </div>
    </div>
  </body>
</html>
`

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: `${companyName} <onboarding@resend.dev>`,
        to: [adminEmail],
        subject: `${urgency} Alerta: Domínio ${domainName} expira em ${daysUntilExpiry} dias`,
        html: emailHtml,
      }),
    })

    if (!response.ok) {
      const error = await response.text()
      throw new Error(`Resend API error: ${error}`)
    }

    const data = await response.json()

    return new Response(JSON.stringify({ success: true, messageId: data.id }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 200,
    })
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      status: 500,
    })
  }
})