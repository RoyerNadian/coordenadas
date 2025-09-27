const Header = () => {
  return (
    <header className="bg-card border-b border-border px-5 py-3 flex items-center justify-center gap-3 shadow-sm">
      <div className="w-9 h-9 rounded-lg bg-card p-1.5 border border-border flex-shrink-0">
        <img 
          src="https://upload.wikimedia.org/wikipedia/commons/e/ee/Logo_del_Ministerio_P%C3%BAblico_de_Panam%C3%A1.png" 
          alt="MP Panamá"
          className="w-full h-full object-contain"
        />
      </div>
      <div className="header-content">
        <h1 className="text-lg font-bold text-foreground mb-0.5 tracking-tight">
          Sistema de Recolección de Coordenadas
        </h1>
        <p className="text-muted-foreground text-xs font-medium">
          Ministerio Público de Panamá - Atención Primaria
        </p>
      </div>
    </header>
  );
};

export default Header;