-- Create coordinates table for storing folder numbers and coordinates
CREATE TABLE public.coordinates (
    id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
    timestamp TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    carpeta TEXT NOT NULL,
    coordenadas TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Since no authentication is needed, we'll make this table publicly accessible
-- Disable RLS to allow public access
ALTER TABLE public.coordinates DISABLE ROW LEVEL SECURITY;

-- Add an index on timestamp for better performance when querying by date
CREATE INDEX idx_coordinates_timestamp ON public.coordinates(timestamp);

-- Add an index on carpeta for searching by folder number
CREATE INDEX idx_coordinates_carpeta ON public.coordinates(carpeta);