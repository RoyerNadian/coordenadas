-- Create coordinates table for storing folder numbers and coordinates
CREATE TABLE public.coordinates (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    "timestamp" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    carpeta TEXT NOT NULL,
    coordenadas TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

CREATE INDEX idx_coordinates_timestamp ON public.coordinates("timestamp");
CREATE INDEX idx_coordinates_carpeta ON public.coordinates(carpeta);

-- Public form, no auth: allow anonymous inserts only, no public read/update/delete
ALTER TABLE public.coordinates ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public insert access to coordinates"
ON public.coordinates
FOR INSERT
TO anon, authenticated
WITH CHECK (true);

GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT INSERT ON public.coordinates TO anon, authenticated;
