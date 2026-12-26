# Edge Functions - Notificações por E-mail

## Funções Criadas

1. **send-payment-reminder** - Envia lembrete de pagamento pendente
2. **send-domain-expiry** - Envia alerta de domínio prestes a expirar

## Configuração

A API Key do Resend já está configurada no arquivo `.env`.

## Deploy

```bash
# Deploy de todas as funções
supabase functions deploy

# Deploy de função específica
supabase functions deploy send-payment-reminder
supabase functions deploy send-domain-expiry
```

## Como usar no Frontend

### Enviar lembrete de pagamento:

```typescript
const response = await fetch('https://<project-ref>.supabase.co/functions/v1/send-payment-reminder', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer <supabase-anon-key>'
  },
  body: JSON.stringify({
    clientEmail: 'cliente@email.com',
    clientName: 'João Silva',
    projectName: 'Site Institucional',
    value: 2500,
    dueDate: '2026-05-15',
    companyName: 'Capybara Holding',
    companyEmail: 'contato@capybaraholding.com.br'
  })
})
```

### Enviar alerta de domínio:

```typescript
const response = await fetch('https://<project-ref>.supabase.co/functions/v1/send-domain-expiry', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer <supabase-anon-key>'
  },
  body: JSON.stringify({
    adminEmail: 'admin@empresa.com',
    domainName: 'empresa.com.br',
    expiryDate: '2026-06-01',
    registrar: 'GoDaddy',
    companyName: 'Capybara Holding',
    companyEmail: 'contato@capybaraholding.com.br',
    daysUntilExpiry: 25
  })
})
```

## Configuração de agendamento (opcional)

Para enviar automaticamente, você pode usar opg (pg_cron) via SQL:

```sql
-- Agendar verificação diária de pagamentos vencendo
SELECT cron.schedule(
  'payment-reminder',
  '0 9 * * *',  -- Todo dia às 9h
  $$
  SELECT send_notification_email();
  $$
);
```