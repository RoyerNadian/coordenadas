-- Ensure RLS policies exist for public access to coordinates table
-- Drop existing policies if they exist to avoid duplicates
DROP POLICY IF EXISTS "Allow public read access to coordinates" ON public.coordinates;
DROP POLICY IF EXISTS "Allow public insert access to coordinates" ON public.coordinates;
DROP POLICY IF EXISTS "Allow public update access to coordinates" ON public.coordinates;
DROP POLICY IF EXISTS "Allow public delete access to coordinates" ON public.coordinates;

-- Create policies for public access (no authentication required)
CREATE POLICY "Allow public read access to coordinates" 
ON public.coordinates 
FOR SELECT 
TO public 
USING (true);

CREATE POLICY "Allow public insert access to coordinates" 
ON public.coordinates 
FOR INSERT 
TO public 
WITH CHECK (true);

CREATE POLICY "Allow public update access to coordinates" 
ON public.coordinates 
FOR UPDATE 
TO public 
USING (true);

CREATE POLICY "Allow public delete access to coordinates" 
ON public.coordinates 
FOR DELETE 
TO public 
USING (true);