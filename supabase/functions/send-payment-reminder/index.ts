import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const RESEND_API_KEY = Deno.env.get('RESEND_API_KEY')!

interface PaymentReminder {
  clientEmail: string
  clientName: string
  projectName: string
  value: number
  dueDate: string
  companyName: string
  companyEmail: string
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
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    )

    const { clientEmail, clientName, projectName, value, dueDate, companyName, companyEmail }: PaymentReminder = await req.json()

    const formattedValue = new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(value)

    const formattedDate = new Date(dueDate + 'T00:00:00').toLocaleDateString('pt-BR')

    const emailHtml = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Reminder de Pagamento</title>
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #f8f9fa; margin: 0; padding: 20px;">
    <div style="max-width: 600px; margin: 0 auto; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.08);">
      <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center;">
        <h1 style="color: white; margin: 0; font-size: 24px;">💰 Lembrete de Pagamento</h1>
      </div>
      <div style="padding: 30px;">
        <p style="color: #333; font-size: 16px; line-height: 1.6;">
          Olá <strong>${clientName}</strong>,
        </p>
        <p style="color: #333; font-size: 16px; line-height: 1.6;">
          Este é um lembrete amigável sobre um pagamento pendente:
        </p>
        <div style="background: #f8f9fa; border-radius: 8px; padding: 20px; margin: 20px 0;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 10px 0; color: #666; border-bottom: 1px solid #eee;"><strong>Projeto:</strong></td>
              <td style="padding: 10px 0; color: #333; border-bottom: 1px solid #eee; text-align: right;">${projectName}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; color: #666; border-bottom: 1px solid #eee;"><strong>Valor:</strong></td>
              <td style="padding: 10px 0; color: #667eea; font-size: 20px; font-weight: bold; text-align: right;">${formattedValue}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; color: #666;"><strong>Vencimento:</strong></td>
              <td style="padding: 10px 0; color: #e53e3e; font-weight: bold; text-align: right;">${formattedDate}</td>
            </tr>
          </table>
        </div>
        <p style="color: #666; font-size: 14px; line-height: 1.6;">
          Para evitar atrasos e manter seu projeto em dia, por favor realize o pagamento o quanto antes.
        </p>
        <p style="color: #666; font-size: 14px; line-height: 1.6;">
          Em caso de dúvidas, entre em contato conosco.
        </p>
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
        to: [clientEmail],
        subject: `💰 Lembrete: Pagamento pendente - ${projectName}`,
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