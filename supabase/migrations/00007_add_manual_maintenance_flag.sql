-- Add is_manual_maintenance boolean to allow manually tagging ad-hoc invoices as maintenance
ALTER TABLE public.pagamentos
ADD COLUMN IF NOT EXISTS is_manual_maintenance BOOLEAN DEFAULT false;
