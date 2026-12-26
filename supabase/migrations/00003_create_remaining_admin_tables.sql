-- 1. Create Orcamentos Table
CREATE TABLE IF NOT EXISTS public.orcamentos (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    client_id UUID REFERENCES public.clientes(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    value DECIMAL(10, 2),
    status TEXT,
    date DATE,
    valid_until DATE,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 2. Create Recibos Table
CREATE TABLE IF NOT EXISTS public.recibos (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    number TEXT,
    client_id UUID REFERENCES public.clientes(id) ON DELETE CASCADE,
    project_id UUID REFERENCES public.projetos(id) ON DELETE CASCADE,
    date DATE,
    value DECIMAL(10, 2),
    services TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 3. Create Manutencoes Table
CREATE TABLE IF NOT EXISTS public.manutencoes (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    client_id UUID REFERENCES public.clientes(id) ON DELETE CASCADE,
    site_url TEXT,
    status TEXT,
    hours_included INTEGER,
    monthly_fee DECIMAL(10, 2),
    extra_hour_fee DECIMAL(10, 2),
    payment_day INTEGER,
    start_date DATE,
    end_date DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

CREATE TABLE IF NOT EXISTS public.manutencao_logs (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    maintenance_id UUID REFERENCES public.manutencoes(id) ON DELETE CASCADE,
    date DATE,
    month TEXT,
    hours_used INTEGER,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 4. Create Despesas Table
CREATE TABLE IF NOT EXISTS public.despesas (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    description TEXT,
    category TEXT,
    value DECIMAL(10, 2),
    date DATE,
    status TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 5. Create Credenciais Table
CREATE TABLE IF NOT EXISTS public.credenciais (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    project_id UUID REFERENCES public.projetos(id) ON DELETE CASCADE,
    title TEXT,
    url TEXT,
    username TEXT,
    password_hash TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 6. Create Dominios Table
CREATE TABLE IF NOT EXISTS public.dominios (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    url TEXT,
    client_id UUID REFERENCES public.clientes(id) ON DELETE CASCADE,
    expiry_date DATE,
    provider TEXT,
    status TEXT,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Enable RLS
ALTER TABLE public.orcamentos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.recibos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.manutencoes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.manutencao_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.despesas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.credenciais ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.dominios ENABLE ROW LEVEL SECURITY;

-- -----------------------------------------------------------------------------
-- ADMIN POLICIES (Full Access for adm-vitor@capybaraholding.com.br)
-- -----------------------------------------------------------------------------

CREATE POLICY "Admin full access orcamentos" ON public.orcamentos 
    FOR ALL USING (auth.jwt() ->> 'email' = 'adm-vitor@capybaraholding.com.br');

CREATE POLICY "Admin full access recibos" ON public.recibos 
    FOR ALL USING (auth.jwt() ->> 'email' = 'adm-vitor@capybaraholding.com.br');

CREATE POLICY "Admin full access manutencoes" ON public.manutencoes 
    FOR ALL USING (auth.jwt() ->> 'email' = 'adm-vitor@capybaraholding.com.br');

CREATE POLICY "Admin full access manutencao_logs" ON public.manutencao_logs 
    FOR ALL USING (auth.jwt() ->> 'email' = 'adm-vitor@capybaraholding.com.br');

CREATE POLICY "Admin full access despesas" ON public.despesas 
    FOR ALL USING (auth.jwt() ->> 'email' = 'adm-vitor@capybaraholding.com.br');

CREATE POLICY "Admin full access credenciais" ON public.credenciais 
    FOR ALL USING (auth.jwt() ->> 'email' = 'adm-vitor@capybaraholding.com.br');

CREATE POLICY "Admin full access dominios" ON public.dominios 
    FOR ALL USING (auth.jwt() ->> 'email' = 'adm-vitor@capybaraholding.com.br');

-- -----------------------------------------------------------------------------
-- CLIENT POLICIES (Read-Only Access for Their Own Data)
-- -----------------------------------------------------------------------------

CREATE POLICY "Clients can view their own budgets" ON public.orcamentos
    FOR SELECT USING (auth.uid() = client_id);

CREATE POLICY "Clients can view their own receipts" ON public.recibos
    FOR SELECT USING (auth.uid() = client_id);

CREATE POLICY "Clients can view their own maintenance contracts" ON public.manutencoes
    FOR SELECT USING (auth.uid() = client_id);

CREATE POLICY "Clients can view their own maintenance logs" ON public.manutencao_logs
    FOR SELECT USING (
        maintenance_id IN (SELECT id FROM public.manutencoes WHERE client_id = auth.uid())
    );

CREATE POLICY "Clients can view their own domains" ON public.dominios
    FOR SELECT USING (auth.uid() = client_id);
