-- 1. Create Projetos Table
CREATE TABLE IF NOT EXISTS public.projetos (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    client_id UUID REFERENCES public.clientes(id) ON DELETE CASCADE,
    type TEXT,
    status TEXT,
    value DECIMAL(10, 2),
    start_date DATE,
    deadline DATE,
    progress INTEGER DEFAULT 0,
    repo_link TEXT,
    site_link TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 2. Create Pagamentos Table
CREATE TABLE IF NOT EXISTS public.pagamentos (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    client_id UUID REFERENCES public.clientes(id) ON DELETE CASCADE,
    project_id UUID REFERENCES public.projetos(id) ON DELETE SET NULL,
    value DECIMAL(10, 2) NOT NULL,
    status TEXT,
    due_date DATE,
    paid_date DATE,
    method TEXT,
    nf TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 3. Create Tarefas Table
CREATE TABLE IF NOT EXISTS public.tarefas (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    project_id UUID REFERENCES public.projetos(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    status TEXT,
    priority TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 4. Create Contratos Table
CREATE TABLE IF NOT EXISTS public.contratos (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    client_id UUID REFERENCES public.clientes(id) ON DELETE CASCADE,
    project_id UUID REFERENCES public.projetos(id) ON DELETE SET NULL,
    title TEXT NOT NULL,
    file_url TEXT,
    file_name TEXT,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Enable RLS
ALTER TABLE public.projetos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pagamentos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tarefas ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contratos ENABLE ROW LEVEL SECURITY;

-- -----------------------------------------------------------------------------
-- ADMIN POLICIES (Full Access for adm-vitor@capybaraholding.com.br)
-- -----------------------------------------------------------------------------

CREATE POLICY "Admin full access projetos" ON public.projetos 
    FOR ALL USING (auth.jwt() ->> 'email' = 'adm-vitor@capybaraholding.com.br');

CREATE POLICY "Admin full access pagamentos" ON public.pagamentos 
    FOR ALL USING (auth.jwt() ->> 'email' = 'adm-vitor@capybaraholding.com.br');

CREATE POLICY "Admin full access tarefas" ON public.tarefas 
    FOR ALL USING (auth.jwt() ->> 'email' = 'adm-vitor@capybaraholding.com.br');

CREATE POLICY "Admin full access contratos" ON public.contratos 
    FOR ALL USING (auth.jwt() ->> 'email' = 'adm-vitor@capybaraholding.com.br');

-- Update the existing clientes table to allow Admin full access
CREATE POLICY "Admin full access clientes" ON public.clientes 
    FOR ALL USING (auth.jwt() ->> 'email' = 'adm-vitor@capybaraholding.com.br');

-- -----------------------------------------------------------------------------
-- CLIENT POLICIES (Read-Only Access for Their Own Data)
-- -----------------------------------------------------------------------------

CREATE POLICY "Clients can view their own projects" ON public.projetos
    FOR SELECT USING (auth.uid() = client_id);

CREATE POLICY "Clients can view their own payments" ON public.pagamentos
    FOR SELECT USING (auth.uid() = client_id);

CREATE POLICY "Clients can view tasks for their projects" ON public.tarefas
    FOR SELECT USING (
        project_id IN (SELECT id FROM public.projetos WHERE client_id = auth.uid())
    );

CREATE POLICY "Clients can view their own contracts" ON public.contratos
    FOR SELECT USING (auth.uid() = client_id);
