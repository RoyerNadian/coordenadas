-- Remove all existing policies except INSERT
DROP POLICY IF EXISTS "Allow public read access to coordinates" ON public.coordinates;
DROP POLICY IF EXISTS "Allow public update access to coordinates" ON public.coordinates;
DROP POLICY IF EXISTS "Allow public delete access to coordinates" ON public.coordinates;

-- Keep only the INSERT policy
-- The INSERT policy should already exist, but let's ensure it's there
DROP POLICY IF EXISTS "Allow public insert access to coordinates" ON public.coordinates;

CREATE POLICY "Allow public insert access to coordinates" 
ON public.coordinates 
FOR INSERT 
TO public 
WITH CHECK (true);