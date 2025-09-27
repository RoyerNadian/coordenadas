import { useState } from "react";
import Header from "@/components/Header";
import CoordinateForm from "@/components/CoordinateForm";
import MapContainer from "@/components/MapContainer";
import InstructionsPanel from "@/components/InstructionsPanel";

const Index = () => {
  const [coordinates, setCoordinates] = useState("");
  const [clearTrigger, setClearTrigger] = useState(0);

  const handleCoordinateSelect = (lat: number, lng: number) => {
    const formattedLat = Number(lat).toFixed(15);
    const formattedLng = Number(lng).toFixed(15);
    setCoordinates(`${formattedLat}, ${formattedLng}`);
  };

  const handleCoordinatesChange = (coords: string) => {
    setCoordinates(coords);
  };

  const handleClearMarkers = () => {
    setCoordinates("");
    setClearTrigger(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-app-bg overflow-hidden">
      <div className="h-screen grid grid-rows-[auto_1fr]">
        <Header />
        
        <main className="grid grid-cols-1 lg:grid-cols-[320px_1fr_280px] xl:grid-cols-[320px_1fr_280px] gap-4 p-4 h-full overflow-hidden">
          <CoordinateForm
            coordinates={coordinates}
            onCoordinatesChange={handleCoordinatesChange}
            onClearMarkers={handleClearMarkers}
          />
          
          <MapContainer
            onCoordinateSelect={handleCoordinateSelect}
            onClearMarkers={handleClearMarkers}
            clearTrigger={clearTrigger}
          />
          
          <div className="hidden lg:block">
            <InstructionsPanel />
          </div>
          
          {/* Mobile instructions */}
          <div className="lg:hidden col-span-full">
            <InstructionsPanel />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Index;
