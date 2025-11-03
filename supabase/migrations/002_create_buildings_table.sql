-- Create buildings table
CREATE TABLE IF NOT EXISTS public.buildings (
  id UUID NOT NULL DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  address TEXT NOT NULL,
  description TEXT NULL,
  image_url TEXT NULL,
  year_built INTEGER NULL,
  earlier_use TEXT NULL,
  submitter_name TEXT NOT NULL,
  submitter_email TEXT NOT NULL,
  is_owner BOOLEAN NULL,
  owner_wishes TEXT NULL,
  lat DOUBLE PRECISION NOT NULL,
  lng DOUBLE PRECISION NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE NULL,
  CONSTRAINT buildings_pkey PRIMARY KEY (id)
) TABLESPACE pg_default;

-- Enable Row Level Security
ALTER TABLE public.buildings ENABLE ROW LEVEL SECURITY;

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS buildings_created_at_idx 
  ON public.buildings USING btree (created_at DESC) 
  TABLESPACE pg_default;

CREATE INDEX IF NOT EXISTS buildings_lat_lng_idx 
  ON public.buildings USING btree (lat, lng) 
  TABLESPACE pg_default;

CREATE INDEX IF NOT EXISTS buildings_year_built_idx 
  ON public.buildings USING btree (year_built) 
  TABLESPACE pg_default;

CREATE INDEX IF NOT EXISTS buildings_earlier_use_idx 
  ON public.buildings USING btree (earlier_use) 
  TABLESPACE pg_default;

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Anyone can view buildings" ON public.buildings;
DROP POLICY IF EXISTS "Authenticated users can insert buildings" ON public.buildings;
DROP POLICY IF EXISTS "Authenticated users can update their own buildings" ON public.buildings;
DROP POLICY IF EXISTS "Authenticated users can delete their own buildings" ON public.buildings;

-- Create RLS policies
-- Allow anyone to view buildings (public read access)
CREATE POLICY "Anyone can view buildings"
  ON public.buildings FOR SELECT
  USING (true);

-- Allow authenticated users to insert buildings
CREATE POLICY "Authenticated users can insert buildings"
  ON public.buildings FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- Allow authenticated users to update buildings
CREATE POLICY "Authenticated users can update buildings"
  ON public.buildings FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- Allow authenticated users to delete buildings
CREATE POLICY "Authenticated users can delete buildings"
  ON public.buildings FOR DELETE
  USING (auth.role() = 'authenticated');

-- Create trigger for updated_at
DROP TRIGGER IF EXISTS update_buildings_updated_at ON public.buildings;

CREATE TRIGGER update_buildings_updated_at
  BEFORE UPDATE ON public.buildings
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

