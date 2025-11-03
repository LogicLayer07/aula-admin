-- Create page_views table for tracking visitor analytics
CREATE TABLE IF NOT EXISTS public.page_views (
  id UUID NOT NULL DEFAULT gen_random_uuid(),
  session_id TEXT NOT NULL,
  page_path TEXT NOT NULL,
  referrer TEXT NULL,
  user_agent TEXT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  CONSTRAINT page_views_pkey PRIMARY KEY (id)
) TABLESPACE pg_default;

-- Enable Row Level Security
ALTER TABLE public.page_views ENABLE ROW LEVEL SECURITY;

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS page_views_created_at_idx 
  ON public.page_views USING btree (created_at DESC) 
  TABLESPACE pg_default;

CREATE INDEX IF NOT EXISTS page_views_session_id_idx 
  ON public.page_views USING btree (session_id) 
  TABLESPACE pg_default;

CREATE INDEX IF NOT EXISTS page_views_page_path_idx 
  ON public.page_views USING btree (page_path) 
  TABLESPACE pg_default;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Anyone can insert page views" ON public.page_views;
DROP POLICY IF EXISTS "Authenticated users can view all page views" ON public.page_views;

-- Create RLS policies
-- Allow anyone to insert page views (for tracking)
CREATE POLICY "Anyone can insert page views"
  ON public.page_views FOR INSERT
  WITH CHECK (true);

-- Only authenticated users (admins) can view page views
CREATE POLICY "Authenticated users can view all page views"
  ON public.page_views FOR SELECT
  USING (auth.role() = 'authenticated');

