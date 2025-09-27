import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix for default markers in Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface MapContainerProps {
  onCoordinateSelect: (lat: number, lng: number) => void;
  onClearMarkers: () => void;
  clearTrigger: number;
}

const MapContainer = ({ onCoordinateSelect, onClearMarkers, clearTrigger }: MapContainerProps) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const maximizedMapRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<L.Map | null>(null);
  const [maximizedMap, setMaximizedMap] = useState<L.Map | null>(null);
  const [marker, setMarker] = useState<L.Marker | null>(null);
  const [maximizedMarker, setMaximizedMarker] = useState<L.Marker | null>(null);
  const [isMaximized, setIsMaximized] = useState(false);

  // Initialize main map
  useEffect(() => {
    if (!mapRef.current) return;

    const panama = [8.4503728, -80.1030601] as [number, number];
    const newMap = L.map(mapRef.current).setView(panama, 10);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(newMap);

    newMap.on('click', (e) => {
      setMapMarker(e.latlng.lat, e.latlng.lng, newMap, 'main');
      onCoordinateSelect(e.latlng.lat, e.latlng.lng);
      
      // Sync with maximized map if open
      if (maximizedMap) {
        setMapMarker(e.latlng.lat, e.latlng.lng, maximizedMap, 'maximized');
        maximizedMap.setView([e.latlng.lat, e.latlng.lng], maximizedMap.getZoom());
      }
    });

    setMap(newMap);

    return () => {
      newMap.remove();
    };
  }, []);

  // Initialize maximized map
  const initMaximizedMap = () => {
    if (!maximizedMapRef.current || maximizedMap) return;

    const panama = [8.4503728, -80.1030601] as [number, number];
    const newMaximizedMap = L.map(maximizedMapRef.current).setView(panama, 10);
    
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors'
    }).addTo(newMaximizedMap);

    newMaximizedMap.on('click', (e) => {
      setMapMarker(e.latlng.lat, e.latlng.lng, newMaximizedMap, 'maximized');
      onCoordinateSelect(e.latlng.lat, e.latlng.lng);
      
      // Sync with main map
      if (map) {
        setMapMarker(e.latlng.lat, e.latlng.lng, map, 'main');
        map.setView([e.latlng.lat, e.latlng.lng], map.getZoom());
      }
    });

    setMaximizedMap(newMaximizedMap);
  };

  const setMapMarker = (lat: number, lng: number, targetMap: L.Map, type: 'main' | 'maximized') => {
    if (type === 'main') {
      if (marker) {
        targetMap.removeLayer(marker);
      }
      const newMarker = L.marker([lat, lng], { draggable: true }).addTo(targetMap);
      newMarker.on('dragend', (e) => {
        const pos = e.target.getLatLng();
        onCoordinateSelect(pos.lat, pos.lng);
        if (maximizedMap && maximizedMarker) {
          setMapMarker(pos.lat, pos.lng, maximizedMap, 'maximized');
        }
      });
      setMarker(newMarker);
    } else {
      if (maximizedMarker) {
        targetMap.removeLayer(maximizedMarker);
      }
      const newMarker = L.marker([lat, lng], { draggable: true }).addTo(targetMap);
      newMarker.on('dragend', (e) => {
        const pos = e.target.getLatLng();
        onCoordinateSelect(pos.lat, pos.lng);
        if (map && marker) {
          setMapMarker(pos.lat, pos.lng, map, 'main');
        }
      });
      setMaximizedMarker(newMarker);
    }
  };

  const maximizeMap = () => {
    setIsMaximized(true);
    document.body.style.overflow = 'hidden';
    
    if (!maximizedMap) {
      setTimeout(() => {
        initMaximizedMap();
      }, 100);
    } else {
      setTimeout(() => {
        maximizedMap.invalidateSize();
        if (marker) {
          const pos = marker.getLatLng();
          maximizedMap.setView([pos.lat, pos.lng], Math.max(map?.getZoom() || 10, 12));
          setMapMarker(pos.lat, pos.lng, maximizedMap, 'maximized');
        }
      }, 100);
    }
  };

  const closeMaximizedMap = () => {
    setIsMaximized(false);
    document.body.style.overflow = 'auto';
    setTimeout(() => {
      map?.invalidateSize();
    }, 300);
  };

  // Clear markers when form is cleared
  useEffect(() => {
    if (clearTrigger > 0) {
      if (marker && map) {
        map.removeLayer(marker);
        setMarker(null);
      }
      if (maximizedMarker && maximizedMap) {
        maximizedMap.removeLayer(maximizedMarker);
        setMaximizedMarker(null);
      }
    }
  }, [clearTrigger, marker, maximizedMarker, map, maximizedMap]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMaximized) {
        closeMaximizedMap();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isMaximized]);

  return (
    <>
      <section className="bg-card rounded-2xl border border-border shadow-md flex flex-col overflow-hidden">
        <div className="px-4 py-3 border-b border-border bg-muted/30 flex justify-between items-center">
          <h2 className="text-sm font-semibold text-foreground">Seleccionar Ubicación</h2>
          <Button
            onClick={maximizeMap}
            size="sm"
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-bold text-xs px-2.5 py-1.5 rounded-lg transition-all hover:-translate-y-0.5"
          >
            ⛶ Maximizar
          </Button>
        </div>
        <div ref={mapRef} className="flex-1 min-h-[400px]" />
      </section>

      {/* Maximized map overlay */}
      {isMaximized && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-md z-50 flex flex-col">
          <div className="bg-card px-6 py-4 flex justify-between items-center border-b border-border">
            <h3 className="text-lg font-semibold text-foreground">Mapa Maximizado - Seleccionar Coordenadas</h3>
            <Button
              onClick={closeMaximizedMap}
              variant="destructive"
              size="sm"
              className="font-bold text-sm px-3 py-2 rounded-lg"
            >
              ✕ Cerrar
            </Button>
          </div>
          <div ref={maximizedMapRef} className="flex-1" />
        </div>
      )}
    </>
  );
};

export default MapContainer;