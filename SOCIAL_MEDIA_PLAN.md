# Capybara Holding — Plano de Implementação: Social Media

## Contexto

A Capybara Holding está expandindo de **desenvolvedora** para **solucionadora digital**. Isso inclui adicionar **Social Media** como forma de contratação, junto ao trabalho de DevWeb existente.

O objetivo é ter um sistema onde:
- Cada cliente pode ter **devweb**, **social media**, ou **ambos**
- O admin define no perfil do cliente quais serviços ele tem
- O dashboard do cliente se adapta dinamicamente based nas tags

---

## Arquitetura Atual (Resumida)

- **Frontend:** React 18 + Vite + TypeScript + Tailwind CSS 4 + shadcn/ui
- **Backend:** Supabase (PostgreSQL + Auth + Edge Functions)
- **ORM:** Prisma 7
- **Estado:** Zustand com persistência
- **Rotas principais:**
  - `/admin/*` — Dashboard administrativo
  - `/cliente` — Portal do cliente
  - `/login` — Autenticação

---

## Camada 1 — Base (Tagging de Serviços)

### 1.1 Banco de Dados

Adicionar campo `service_tags` na tabela `clientes`:

```sql
-- No migration do Supabase ou no schema.prisma
ALTER TABLE clientes ADD COLUMN service_tags TEXT[] DEFAULT ARRAY['devweb'];
```

**Valores possíveis:**
- `["devweb"]` — cliente só de devweb (default, retrocompatível)
- `["social-media"]` — cliente só de social media
- `["devweb", "social-media"]` — cliente com ambos

### 1.2 Schema Prisma

No `prisma/schema.prisma`, no model `clientes`:

```prisma
service_tags     String[]       @default(["devweb"])
```

### 1.3 Tipo TypeScript (store.ts)

```typescript
export interface Client {
    // ... campos existentes ...
    serviceTags?: string[];
}
```

### 1.4 Toggle no Formulário (ClientForm.tsx)

Adicionar seção "Serviços Contratados" no card de Informações Internas:

- Dois toggle switches: **DevWeb** e **Social Media**
- Pelo menos **DevWeb** vem ativo por padrão (não pode desativar se for o único)
- Visual com badges coloridos pra cada serviço ativo

**Nota:** Este é o ponto-chave de controle. O admin troca aqui e reflete em todo o sistema.

---

## Camada 2 — Perfil Social Media do Cliente

Quando o toggle de social media está ativo, o `ClientForm` deve revelar campos extras organizados em uma nova seção.

### 2.1 Campos de Perfil Social

| Campo | Tipo | Descrição |
|-------|------|-----------|
| Redes ativas | Multi-select | Instagram, Facebook, TikTok, LinkedIn, YouTube, X (Twitter) |
| @ Redes sociais | Textos (um por rede) | User/handle de cada rede |
| Objetivo principal | Select | Awareness, Vendas, Engajamento, Comunidade, Tráfego |
| Frequência de posts | Select | 1x/sem, 2x/sem, 3x/sem, 5x/sem, diário |
| Público-alvo | Textarea | Descrição breve do público |
| Hashtags de marca | Input (tags) | Tags principais usadas pela marca |
| Periodicidade de relatórios | Select | Semanal, Quinzenal, Mensal |
| Redes principais | Select único | A rede mais importante pro cliente |

### 2.2 Tabela no Banco

Criar tabela `cliente_social_profiles`:

```sql
CREATE TABLE cliente_social_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    client_id UUID NOT NULL REFERENCES clientes(id),
    platforms TEXT[],           -- ['instagram', 'facebook']
    handles JSONB,              -- {"instagram": "@marca", "facebook": "marcabr"}
    primary_goal VARCHAR(50),   -- 'awareness' | 'vendas' | 'engajamento'
    post_frequency VARCHAR(20), -- '1x' | '2x' | '3x' | '5x' | 'daily'
    target_audience TEXT,
    brand_hashtags TEXT[],
    report_frequency VARCHAR(20), -- 'semanal' | 'quinzenal' | 'mensal'
    main_platform VARCHAR(30),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## Camada 3 — Funcionalidades Social Media

### 3.1 Nova Tabela: Posts Agendados

**`social_posts`**

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `id` | UUID | PK |
| `client_id` | UUID | FK para clientes |
| `title` | VARCHAR(255) | Título/resumo do post |
| `caption` | TEXT | Texto do post |
| `image_url` | TEXT | URL da imagem/anexo |
| `platform` | VARCHAR(30) | instagram, facebook, tiktok, linkedin, youtube, twitter |
| `scheduled_date` | DATE | Data agendada |
| `scheduled_time` | TIME | Horário agendado |
| `status` | VARCHAR(20) | rascunho, agendado, publicado, removido |
| `published_date` | DATE | Data real da publicação |
| `metrics` | JSONB | `{"likes": 0, "comments": 0, "shares": 0, "views": 0, "reach": 0}` |
| `created_by` | UUID | Admin que criou |
| `created_at` | TIMESTAMPTZ | |
| `updated_at` | TIMESTAMPTZ | |

### 3.2 Nova Tabela: Métricas Periódicas

**`social_metrics`**

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `id` | UUID | PK |
| `client_id` | UUID | FK |
| `platform` | VARCHAR(30) | |
| `date` | DATE | Data do registro |
| `followers` | INTEGER | Seguidores |
| `following` | INTEGER | Seguindo |
| `posts_count` | INTEGER | Posts no período |
| `engagement_rate` | DECIMAL(5,2) | % engajamento |
| `reach` | INTEGER | Alcance |
| `impressions` | INTEGER | Impressões |
| `notes` | TEXT | Observações |

### 3.3 Nova Tabela: Relatórios

**`social_reports`**

| Campo | Tipo | Descrição |
|-------|------|-----------|
| `id` | UUID | PK |
| `client_id` | UUID | FK |
| `period` | VARCHAR(20) | semanal, quinzenal, mensal |
| `start_date` | DATE | |
| `end_date` | DATE | |
| `content` | JSONB | Estrutura do relatório |
| `pdf_url` | TEXT | URL do PDF (se gerado) |
| `created_at` | TIMESTAMPTZ | |

---

## Camada 4 — Dashboard do Cliente (Social)

O `ClientDashboard.tsx` deve ler `clientRow.service_tags` e renderizar tabs condicionais.

### 4.1 Lógica de Renderização

```
service_tags = ["devweb", "social-media"]
  → Renderiza TODAS as tabs (devweb + social)

service_tags = ["devweb"]
  → Tabs DevWeb: Visão Geral, Tarefas, Docs & Finanças, Cofre, Orçamentos

service_tags = ["social-media"]
  → Tabs Social: Calendário, Métricas, Relatórios, Briefing
```

### 4.2 Tabs do Dashboard Social

**Calendário de Posts**
- Visão mensal com grid de dias
- Posts agendados mostrados por dia
- Cores por plataforma (Instagram = rosa, Facebook = azul, etc.)
- Botão "Ver post" abre modal com caption e imagem
- Admin pode criar posts direto do admin

**Métricas**
- Gráficos de crescimento de seguidores (linha por plataforma)
- Gráfico de engajamento por período
- Cards: Novos seguidores, Taxa de engajamento, Alcance total, Posts publicados
- Tabela histórica com dados por semana/mês

**Relatórios**
- Lista de relatórios gerados
- Download de PDF
- Gerar novo relatório (por período)

**Briefing**
- Resumo do perfil social do cliente
- Redes ativas, objetivos, frequência
- Editável pelo cliente (opcional, ou só admin)

---

## Camada 5 — Admin (Gerenciamento)

### 5.1 Filtros na ClientList

Na `ClientList.tsx`, adicionar filtro por serviço:
- Dropdown: Todos / DevWeb / Social Media / Ambos

Badges visuais em cada linha:
- `DEV` (verde) — só devweb
- `SM` (roxo) — só social media
- `DEV + SM` — ambos

### 5.2 Página de Gerenciamento Social (Admin)

Nova rota: `/admin/social`

**Seções:**
- **Calendário Geral** — visão de todos os posts de todos os clientes
- **Métricas Consolidadas** —汇总 de métricas por cliente
- **Criar Post** — formulário rápido pra agendar post pra um cliente

### 5.3 Criar/Editar Posts (Admin)

Componente `PostForm.tsx` com:
- Seletor de cliente
- Plataforma (multi ou única)
- Caption com contador de caracteres
- Upload de imagem (upload pro Supabase Storage)
- Data e horário de agendamento
- Preview do post

### 5.4 Dashboard Analytics Social (Admin)

Página em `/admin/social-analytics`:
- Gráfico de posts publicados por semana (barras)
- Gráfico de engajamento médio por plataforma
- Top 5 clientes por crescimento de seguidores
- Posts mais performáticos (por curtidas/compartilhamentos)

---

## Camada 6 — Pagamentos Social Media

### 6.1 Modelo Unificado via Manutenção

O sistema de `manutencoes` já existe e funciona bem para recorrências mensais.

Adaptar para Social Media:

| Campo existente | Uso DevWeb | Uso Social |
|----------------|-----------|-----------|
| `site_url` | URL do site | URL da rede principal |
| `monthly_fee` | Mensalidade manutenção | Mensalidade social media |
| `hours_included` | Horas suporte | Horas criação de conteúdo |
| `extra_hour_fee` | Valor hora extra | Valor post adicional |

**Adicionar campo `service_type`:**
```sql
ALTER TABLE manutencoes ADD COLUMN service_type VARCHAR(20) DEFAULT 'devweb';
-- 'devweb' | 'social-media'
```

### 6.2 Tabela de Pagamentos (mesmo pagamentos existente)

Pagamentos de social media usam a tabela `pagamentos` já existente com `maintenance_id`.

---

## Camada 7 — Nice to Have (Fase 2+)

### 7.1 Integração com APIs de Redes Sociais
- Instagram Basic Display API (seguidores, métricas)
- Facebook Graph API
- TikTok API

### 7.2 Gerador de Relatórios PDF (Social)
- Template visual com logo da Capybara
- Gráficos inline
- Resumo do período com insights

### 7.3 Notificações
- Email pro admin quando post é publicado
- Alerta se métricas caíram significativamente

### 7.4 Onboarding Social Media
- Wizard específico pra novos clientes de social media
- Coleta de credenciais de redes sociais
- Definição de objetivos e público

---

## Ordem de Implementação Sugerida

| Fase | Escopo | Prioridade |
|------|--------|------------|
| **Fase 1** | Tags no banco + toggle no ClientForm + ClientDashboard condicional | Alta — É o core do sistema |
| **Fase 2** | Tabela social_posts + CRUD de posts + Calendário no admin | Alta — Funcionalidade básica |
| **Fase 3** | Dashboard Social no cliente (tabs sociais) | Alta — Entrega pro cliente |
| **Fase 4** | Tabela social_metrics + Métricas no dashboard | Média |
| **Fase 5** | Perfil social no ClientForm + Briefing | Média |
| **Fase 6** | Manutenção Social Media + Pagamentos | Média |
| **Fase 7** | Filtros + badges na ClientList | Média |
| **Fase 8** | Reports/consolidados no admin | Baixa |

---

## Resumo Técnico por Arquivo

### Arquivos a Modificar

| Arquivo | Mudança |
|---------|---------|
| `prisma/schema.prisma` | Adicionar `service_tags` no model `clientes` |
| `supabase/migrations/` | Migration pra adicionar campo + tabelas sociais |
| `src/lib/store.ts` | Atualizar interface `Client` + operações CRUD |
| `src/features/clients/components/ClientForm.tsx` | Adicionar toggle de serviços + campos sociais |
| `src/pages/client/ClientDashboard.tsx` | Ler tags, renderizar tabs condicionais |
| `src/features/clients/components/ClientList.tsx` | Filtros por tag + badges |
| `src/App.tsx` | Rotas do admin social |

### Arquivos a Criar

| Arquivo | Descrição |
|---------|-----------|
| `src/features/social/components/PostForm.tsx` | Criar/editar posts |
| `src/features/social/components/PostCalendar.tsx` | Calendário visual de posts |
| `src/features/social/components/MetricsChart.tsx` | Gráficos de métricas |
| `src/features/social/components/SocialBriefing.tsx` | Briefing social |
| `src/features/social/components/ReportGenerator.tsx` | Gerar relatórios |
| `src/pages/admin/SocialPage.tsx` | Página principal do admin |
| `src/pages/admin/SocialAnalytics.tsx` | Analytics social |
| `src/pages/client/SocialDashboard.tsx` | Dashboard social do cliente |

### Tabelas a Criar

1. `cliente_social_profiles` — Perfil social do cliente
2. `social_posts` — Posts agendados/publicados
3. `social_metrics` — Métricas por período
4. `social_reports` — Relatórios gerados

---

## Configuração do Supabase

### Policies RLS

```sql
-- social_posts: cliente vê só os dele, admin vê todos
CREATE POLICY "clientes_view_own_posts" ON social_posts
    FOR SELECT USING (client_id IN (
        SELECT id FROM clientes WHERE email = auth.jwt() ->> 'email'
    ));

-- social_metrics: mesma lógica
CREATE POLICY "clientes_view_own_metrics" ON social_metrics
    FOR SELECT USING (client_id IN (
        SELECT id FROM clientes WHERE email = auth.jwt() ->> 'email'
    ));
```

---

## Considerações Finais

1. **Retrocompatibilidade:** Clientes existentes sem `service_tags` recebem `["devweb"]` por default. Nada quebra.

2. **Admin cria os posts:** Cliente não cria posts por conta própria (pelo menos na V1). Admin ou a Capybara que cria e agenda.

3. **Métricas manuais:** Na V1, métricas são inseridas manualmente pelo admin (não tem integração com APIs das redes sociais ainda).

4. **Pagamentos:** Social media usa o mesmo sistema de manutenção/pagamentos existente — só muda o `service_type`.

5. **UI/UX:** O dashboard social deve ter visual diferente do devweb (cores mais vibrantes, cards sociais, etc) — marca a diferença de serviço.

---

*Documento gerado em: 08/05/2026*
*Projeto: capybaraholding.com.br*