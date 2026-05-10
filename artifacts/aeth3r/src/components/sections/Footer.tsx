export function Footer() {
  return (
    <footer className="border-t border-border bg-background py-12 relative overflow-hidden">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center relative z-10">
        <div className="mb-6 md:mb-0">
          <h4 className="font-serif font-bold text-2xl tracking-tighter text-white mb-2">AETH3R</h4>
          <p className="text-xs text-muted-foreground font-mono uppercase tracking-widest">Design System Intelligence</p>
        </div>
        
        <div className="flex gap-8 text-sm font-mono text-muted-foreground">
          <a href="#" className="hover:text-primary transition-colors">Manifesto</a>
          <a href="#" className="hover:text-primary transition-colors">Components</a>
          <a href="#" className="hover:text-primary transition-colors">System.Log</a>
        </div>
      </div>
      
      <div className="absolute bottom-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50" />
    </footer>
  );
}
