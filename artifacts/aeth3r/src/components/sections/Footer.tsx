export function Footer() {
  return (
    <footer className="border-t border-border bg-background py-16 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-32 bg-primary/5 blur-[60px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start gap-10 mb-12">
          {/* Brand */}
          <div>
            <h4 className="font-serif font-black text-3xl tracking-tight text-foreground mb-1">A3TH3R</h4>
            <p className="text-xs text-muted-foreground font-mono uppercase tracking-widest mb-3">Design System Intelligence</p>
            <p className="text-xs text-muted-foreground font-mono">O Arquiteto Visual do Ecossistema ZENTR3</p>
          </div>

          {/* Nav links */}
          <div className="flex gap-10 text-sm font-mono text-muted-foreground">
            <div className="flex flex-col gap-3">
              <span className="text-xs text-secondary uppercase tracking-widest mb-1">Sistema</span>
              <a href="#" className="hover:text-primary transition-colors">Manifesto</a>
              <a href="#" className="hover:text-primary transition-colors">Capabilities</a>
              <a href="#" className="hover:text-primary transition-colors">Architecture</a>
            </div>
            <div className="flex flex-col gap-3">
              <span className="text-xs text-secondary uppercase tracking-widest mb-1">Marca</span>
              <a href="#" className="hover:text-primary transition-colors">Brand Manual</a>
              <a href="#" className="hover:text-primary transition-colors">System.Log</a>
              <a href="#" className="hover:text-primary transition-colors">Ecossistema</a>
            </div>
          </div>

          {/* Tagline block */}
          <div className="max-w-xs">
            <p className="font-serif text-sm text-foreground/50 italic border-l-2 border-secondary/40 pl-4 leading-relaxed">
              "Where Art Meets Intelligence.<br />Experiences Become Legacy."
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-6 border-t border-border/40 gap-4">
          <p className="text-xs font-mono text-muted-foreground/60 uppercase tracking-widest">
            A3TH3R — Design System Intelligence — Powered by ZENTR3
          </p>
          <div className="flex gap-6 text-xs font-mono text-muted-foreground/50">
            <span>ART + INTELLIGENCE</span>
            <span className="text-border">·</span>
            <span>HARMONIA + INOVAÇÃO</span>
            <span className="text-border">·</span>
            <span>ESTÉTICA + SIGNIFICADO</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 w-full h-[2px] bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-60" />
    </footer>
  );
}
