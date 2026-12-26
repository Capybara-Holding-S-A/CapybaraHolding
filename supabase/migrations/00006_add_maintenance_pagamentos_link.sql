-- Add maintenance_id to pagamentos to link generated invoices to the maintenance contract
ALTER TABLE public.pagamentos
ADD COLUMN IF NOT EXISTS maintenance_id UUID REFERENCES public.manutencoes(id) ON DELETE SET NULL;
