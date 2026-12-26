-- 1. Create admin_settings table (singleton)
CREATE TABLE IF NOT EXISTS public.admin_settings (
    id INTEGER PRIMARY KEY DEFAULT 1,
    name TEXT DEFAULT '',
    cpf_cnpj TEXT DEFAULT '',
    email TEXT DEFAULT '',
    phone TEXT DEFAULT '',
    address TEXT DEFAULT '',
    bank_info TEXT DEFAULT '',
    logo_url TEXT DEFAULT '',
    pix_key TEXT DEFAULT '',
    pix_key_type TEXT DEFAULT 'CPF',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    -- Ensure only one row exists
    CONSTRAINT single_row CHECK (id = 1)
);

-- Insert the default singleton row if it doesn't exist
INSERT INTO public.admin_settings (id) VALUES (1) ON CONFLICT (id) DO NOTHING;

-- Enable RLS
ALTER TABLE public.admin_settings ENABLE ROW LEVEL SECURITY;

-- -----------------------------------------------------------------------------
-- ADMIN POLICIES (Full Access for adm-vitor@capybaraholding.com.br)
-- -----------------------------------------------------------------------------
CREATE POLICY "Admin full access admin_settings" ON public.admin_settings 
    FOR ALL USING (auth.jwt() ->> 'email' = 'adm-vitor@capybaraholding.com.br');

-- -----------------------------------------------------------------------------
-- CLIENT POLICIES (Read-Only Access for the PIX Key Data)
-- -----------------------------------------------------------------------------
CREATE POLICY "Clients can view admin_settings" ON public.admin_settings
    FOR SELECT USING (auth.role() = 'authenticated');
