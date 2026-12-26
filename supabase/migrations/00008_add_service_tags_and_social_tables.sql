-- Add service_tags column to clientes table
ALTER TABLE public.clientes ADD COLUMN IF NOT EXISTS service_tags TEXT[] DEFAULT ARRAY['devweb'];

-- Create cliente_social_profiles table
CREATE TABLE IF NOT EXISTS public.cliente_social_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    client_id UUID NOT NULL UNIQUE REFERENCES public.clientes(id) ON DELETE CASCADE,
    platforms TEXT[] DEFAULT ARRAY[]::TEXT[],
    handles JSONB DEFAULT '{}'::JSONB,
    primary_goal TEXT,
    post_frequency TEXT,
    target_audience TEXT,
    brand_hashtags TEXT[] DEFAULT ARRAY[]::TEXT[],
    report_frequency TEXT,
    main_platform TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create social_posts table
CREATE TABLE IF NOT EXISTS public.social_posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    client_id UUID NOT NULL REFERENCES public.clientes(id) ON DELETE CASCADE,
    title TEXT,
    caption TEXT,
    image_url TEXT,
    platform TEXT NOT NULL,
    scheduled_date DATE,
    scheduled_time TEXT,
    status TEXT DEFAULT 'rascunho',
    published_date DATE,
    metrics JSONB DEFAULT '{"likes": 0, "comments": 0, "shares": 0, "views": 0, "reach": 0}'::JSONB,
    created_by UUID,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create social_metrics table
CREATE TABLE IF NOT EXISTS public.social_metrics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    client_id UUID NOT NULL REFERENCES public.clientes(id) ON DELETE CASCADE,
    platform TEXT NOT NULL,
    date DATE NOT NULL,
    followers INTEGER,
    following_count INTEGER,
    posts_count INTEGER,
    engagement_rate DECIMAL(5,2),
    reach INTEGER,
    impressions INTEGER,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create social_reports table
CREATE TABLE IF NOT EXISTS public.social_reports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    client_id UUID NOT NULL REFERENCES public.clientes(id) ON DELETE CASCADE,
    period TEXT,
    start_date DATE,
    end_date DATE,
    content JSONB,
    pdf_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_cliente_social_profiles_client_id ON public.cliente_social_profiles(client_id);
CREATE INDEX IF NOT EXISTS idx_social_posts_client_id ON public.social_posts(client_id);
CREATE INDEX IF NOT EXISTS idx_social_posts_scheduled_date ON public.social_posts(scheduled_date);
CREATE INDEX IF NOT EXISTS idx_social_posts_status ON public.social_posts(status);
CREATE INDEX IF NOT EXISTS idx_social_metrics_client_id ON public.social_metrics(client_id);
CREATE INDEX IF NOT EXISTS idx_social_metrics_platform ON public.social_metrics(platform);
CREATE INDEX IF NOT EXISTS idx_social_metrics_date ON public.social_metrics(date);
CREATE INDEX IF NOT EXISTS idx_social_reports_client_id ON public.social_reports(client_id);

-- RLS Policies
ALTER TABLE public.cliente_social_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.social_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.social_metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.social_reports ENABLE ROW LEVEL SECURITY;

-- Admin can do everything
CREATE POLICY "Admin full access cliente_social_profiles" ON public.cliente_social_profiles FOR ALL USING (true);
CREATE POLICY "Admin full access social_posts" ON public.social_posts FOR ALL USING (true);
CREATE POLICY "Admin full access social_metrics" ON public.social_metrics FOR ALL USING (true);
CREATE POLICY "Admin full access social_reports" ON public.social_reports FOR ALL USING (true);

-- Clients can see their own data
CREATE POLICY "Clients view own social_posts" ON public.social_posts FOR SELECT USING (client_id IN (SELECT id FROM public.clientes WHERE id = auth.uid()));
CREATE POLICY "Clients view own social_metrics" ON public.social_metrics FOR SELECT USING (client_id IN (SELECT id FROM public.clientes WHERE id = auth.uid()));
CREATE POLICY "Clients view own social_reports" ON public.social_reports FOR SELECT USING (client_id IN (SELECT id FROM public.clientes WHERE id = auth.uid()));