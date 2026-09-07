import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { insforge } from "@/integrations/insforge/client";

interface CoordinateFormProps {
  coordinates: string;
  onCoordinatesChange: (coords: string) => void;
  onClearMarkers: () => void;
}

const CoordinateForm = ({ coordinates, onCoordinatesChange, onClearMarkers }: CoordinateFormProps) => {
  const [carpeta, setCarpeta] = useState("");
  const { toast } = useToast();

  const handleSave = async () => {
    if (!carpeta.trim() || !coordinates.trim()) {
      toast({
        title: "Campos requeridos",
        description: "Complete Carpeta y Coordenadas",
        variant: "destructive",
      });
      return;
    }

    if (!/^-?\d+(\.\d+)?,\s*-?\d+(\.\d+)?$/.test(coordinates)) {
      toast({
        title: "Formato inválido",
        description: "Use el formato: lat,lng",
        variant: "destructive",
      });
      return;
    }

    try {
      const { error } = await insforge.database
        .from('coordinates')
        .insert([{
          carpeta: carpeta.trim(),
          coordenadas: coordinates.trim()
        }]);

      if (error) {
        throw error;
      }

      toast({
        title: "✅ ¡Registro guardado exitosamente!",
        description: `📁 Carpeta: ${carpeta} • 📍 Coordenadas: ${coordinates} • ¡Datos almacenados de forma segura!`,
      });

      // Clear form after successful save
      setCarpeta("");
      onCoordinatesChange("");
      onClearMarkers();
    } catch (error) {
      console.error('Error saving coordinates:', error);
      toast({
        title: "Error al guardar",
        description: "No se pudo guardar el registro. Intente nuevamente.",
        variant: "destructive",
      });
    }
  };

  const copyCoordinates = () => {
    if (!coordinates) {
      toast({
        title: "Sin coordenadas",
        description: "Primero seleccione un punto en el mapa",
        variant: "destructive",
      });
      return;
    }
    
    navigator.clipboard.writeText(coordinates);
    toast({
      title: "Coordenadas copiadas",
      description: "Las coordenadas se han copiado al portapapeles",
    });
  };

  const googleMapsUrl = "https://www.google.com/maps?authuser=0";

  const openGoogleMaps = () => {
    try {
      const newWin = window.open(googleMapsUrl, "_blank", "noopener,noreferrer");
      if (!newWin) throw new Error("popup-blocked");
    } catch (e) {
      // Fallback: copy the link and notify
      try { navigator.clipboard?.writeText(googleMapsUrl); } catch {}
      toast({
        title: "No se pudo abrir Google Maps",
        description: "Copiamos el enlace al portapapeles. Habilite los pop‑ups y vuelva a intentarlo.",
      });
    }
  };

  return (
    <aside className="bg-sidebar-bg rounded-2xl border border-border p-5 shadow-md flex flex-col h-full">
      <h2 className="text-base font-semibold mb-4 text-foreground">Datos del Registro</h2>
      
      <div className="space-y-4 flex-1">
        <div>
          <Label htmlFor="carpeta" className="text-sm font-semibold text-foreground mb-2 block">
            Número de Carpeta
          </Label>
          <Input
            id="carpeta"
            value={carpeta}
            onChange={(e) => setCarpeta(e.target.value)}
            placeholder="Ej: 202400003456"
            className="bg-form-bg border-2 border-border rounded-xl py-3 px-3.5 text-sm font-medium text-foreground placeholder:text-muted-foreground focus:border-primary focus:bg-card transition-all"
          />
        </div>

        <div>
          <Label htmlFor="coordenadas" className="text-sm font-semibold text-foreground mb-2 block">
            Coordenadas
          </Label>
          <Input
            id="coordenadas"
            value={coordinates}
            onChange={(e) => onCoordinatesChange(e.target.value)}
            placeholder="Clic en el mapa o pegue lat,lng"
            className="bg-form-bg border-2 border-border rounded-xl py-3 px-3.5 text-sm font-medium text-foreground placeholder:text-muted-foreground focus:border-primary focus:bg-card transition-all"
          />
        </div>
      </div>

      <div className="space-y-2 mt-6">
        <Button 
          onClick={handleSave}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-sm py-3 px-4 rounded-xl transition-all hover:-translate-y-0.5"
        >
          💾 Guardar Registro
        </Button>
        <Button 
          onClick={copyCoordinates}
          variant="secondary"
          className="w-full bg-muted hover:bg-muted/80 text-muted-foreground font-bold text-sm py-3 px-4 rounded-xl transition-all hover:-translate-y-0.5"
        >
          📋 Copiar Coordenadas
        </Button>
        <Button
          onClick={openGoogleMaps}
          variant="outline"
          className="w-full bg-card hover:bg-accent text-accent-foreground border-2 border-border font-bold text-sm py-3 px-4 rounded-xl transition-all hover:-translate-y-0.5"
          aria-label="Abrir en Google Maps"
        >
          🗺️ Ver en Google Maps
        </Button>
      </div>
    </aside>
  );
};

export default CoordinateForm;