# Plano de Desenvolvimento - Capybara Holding

## Visão Geral do Projeto

Plataforma B2B para gestão de clientes, projetos, contratos e pagamentos para uma fábrica de software e agência tech.

---

## Estado Atual

### ✅ Funcionalidades Implementadas

1. **Autenticação**
   - Login com e-mail/senha via Supabase Auth
   - Redirecionamento automático (Admin vs Cliente)
   - Session management

2. **Dashboard Admin** (`/admin`)
   - Cards de resumo (receita, clientes, projetos)
   - Gráfico de receita mensal (últimos 6 meses)
   - Previsão de fluxo de caixa (próximos 6 meses)
   - Calendário de pagamentos
   - Alertas de pagamentos atrasados
   - Alertas de domínios vencendo

3. **Gestão de Clientes** (`/admin/clients`)
   - CRUD completo de clientes
   - Status (Ativo/Inativo)
   - Tipos (PF/PJ)

4. **Gestão de Projetos** (`/admin/projects`)
   - CRUD de projetos
   - Status, progresso, datas
   - Link para repositório e site

5. **Gestão de Contratos** (`/admin/contracts`)
   - Upload de contratos (PDF)
   - Armazenamento em base64

6. **Gestão de Pagamentos** (`/admin/payments`)
   - Parcelas de projetos
   - Mensalidades de manutenção
   - Status (Pendente/Pago/Atrasado)
   - Histórico de pagamentos

7. **Gestão de Orçamentos** (`/admin/budgets`)
   - Criação de orçamentos
   - Validade

8. **Gestão de Recibos** (`/admin/receipts`)
   - Geração de PDFs
   - Numeração sequencial

9. **Gestão de Manutenção** (`/admin/maintenance`)
   - Contratos de manutenção mensal
   - Horas inclusas
   - Controle de horas extras

10. **Gestão de Domínios** (`/admin/domains`)
    - Controle de vencimento
    - Provider

11. **Gestão de Despesas** (`/admin/expenses`)
    - Cadastro de despesas
    - Categorias

12. **Portal do Cliente** (`/cliente`)
    - Dashboard simplificado
    - Visualização de projetos e pagamentos

13. **Site Público** (`/`)
    - Home page
    - Serviços (Templates, CRM, Portfólios, Institucional)
    - Cases
    - Contato
    - Páginas legais

---

## Melhorias Prioritárias

### 🔴 Alta Prioridade

1. **Sistema de Tarefas** (`/admin/projects/:id/tasks`)
   - Implementar CRUD completo de tarefas
   - Kanban ou lista
   - Prioridade e status

2. **Dashboard do Cliente** - Melhorar
   - Mais informações relevantes
   - Downloads de contratos/recibos
   - Chat de suporte

3. **Relatórios PDF**
   - Relatório mensal automático
   - Exportação de dados (Excel/CSV)

### 🟡 Média Prioridade

4. **Sistema de Notificações**
   - E-mail para pagamentos vencendo
   - E-mail para domínios vencendo
   - Notificações in-app

5. **Login Social**
   - Google OAuth
   - GitHub OAuth

6. **Two-Factor Authentication (2FA)**
   - TOTP para admin

7. **Dark Mode Completo**
   - Revisar todas as páginas
   - Dark mode forçado vs toggle

### 🟢 Baixa Prioridade

8. **API REST Externa**
   - Expor dados para integrações
   - Webhooks

9. **App Mobile**
   - PWA ou React Native

10. **Chat/Suporte em Tempo Real**
    - Integração com widget

---

## Stack Técnica

- **Frontend**: React 18 + Vite + TypeScript
- **Styling**: Tailwind CSS 4 + shadcn/ui + Radix UI
- **State**: Zustand
- **Backend**: Supabase (PostgreSQL + Auth + Storage)
- **PDF**: @react-pdf/renderer
- **Charts**: Recharts
- **Auth**: Supabase Auth (email/password)

---

## Melhorias Implementadas (Maio 2026)

### ✅ Concluído

1. **Sistema de Tarefas (Kanban)** - Já existia integrado ao card de cada projeto
2. **Dashboard do Cliente Melhorado** - Adicionado botão flutuante de WhatsApp para suporte rápido
3. **Relatórios CSV** - Exportação de dados (pagamentos, clientes, projetos) no Dashboard Admin
4. **Dark Mode** - Corrigido para aplicar tema na inicialização via App.tsx useEffect
5. **2FA** - Adicionada seção informativa no Profile (requer configuração no Supabase)

### ⏳ Pendente

- **Notificações por e-mail** - Edge Functions criadas! basta fazer deploy:
  ```bash
  supabase functions deploy
  ```
  Arquivos em: `supabase/functions/`

---

## Observações

- O login já possui o design "Neo-Brutalismo Tecnológico" proposto anteriormente
- Database schema completo com todas as tabelas necessárias
- Build atual está na pasta `dist/`
- Build foi testado e concluído com sucesso!