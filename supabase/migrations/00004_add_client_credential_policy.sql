-- Adiciona política (RLS) para clientes visualizarem as credenciais de seus próprios projetos
CREATE POLICY "Clients can view their own credentials" ON public.credenciais
    FOR SELECT USING (
        project_id IN (SELECT id FROM public.projetos WHERE client_id = auth.uid())
    );
