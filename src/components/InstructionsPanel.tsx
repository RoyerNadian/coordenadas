const InstructionsPanel = () => {
  const instructions = [
    "Clic en el mapa para tomar coordenadas",
    "O pegue lat,lng desde Google Maps", 
    "Ingrese el número de carpeta",
    "Guarde (confirmación rápida)"
  ];

  return (
    <aside className="bg-card rounded-2xl border border-border p-4 shadow-md overflow-y-auto">
      <h3 className="text-sm font-semibold text-foreground mb-3">Guía Rápida</h3>
      <div className="space-y-2">
        {instructions.map((instruction, index) => (
          <div key={index} className="bg-muted/30 p-3 rounded-xl border border-border text-xs font-medium text-muted-foreground flex gap-2 items-start">
            <span className="w-5 h-5 bg-primary text-primary-foreground rounded-md text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
              {index + 1}
            </span>
            <span className="leading-relaxed">{instruction}</span>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default InstructionsPanel;