import { motion } from "framer-motion";

export function Intelligence() {
  return (
    <section className="py-32 relative overflow-hidden bg-background">
      <div className="container mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center gap-16">
        
        <div className="md:w-1/2">
          <h2 className="text-3xl md:text-5xl font-serif font-bold uppercase tracking-tight text-white mb-6">
            AI-Native <br/>Experience Architecture
          </h2>
          <p className="text-lg text-muted-foreground font-sans mb-8">
            AETH3R doesn't just apply styles—it understands the semantic meaning of data. When KERN3L passes a complex blockchain transaction, AETH3R autonomously determines the most effective visual representation.
          </p>
          
          <ul className="space-y-4 font-mono text-sm text-foreground/80">
            <li className="flex items-center gap-3">
              <span className="text-secondary">[{'>'}]</span> Analyzes data density and structure
            </li>
            <li className="flex items-center gap-3">
              <span className="text-secondary">[{'>'}]</span> Selects optimal UI paradigms
            </li>
            <li className="flex items-center gap-3">
              <span className="text-secondary">[{'>'}]</span> Generates responsive component trees
            </li>
            <li className="flex items-center gap-3">
              <span className="text-secondary">[{'>'}]</span> Applies contextual motion choreography
            </li>
          </ul>
        </div>

        <div className="md:w-1/2 w-full">
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="border border-border/50 bg-card p-6 font-mono text-xs md:text-sm text-muted-foreground overflow-hidden relative shadow-[0_0_50px_rgba(0,0,0,0.5)]"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-primary" />
            
            <div className="flex gap-2 mb-4 border-b border-border/50 pb-4">
              <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
              <span className="ml-auto text-primary/50">aeth3r_process.log</span>
            </div>

            <div className="space-y-2 opacity-80">
              <p><span className="text-primary">Sys:</span> Ingesting payload from KERN3L...</p>
              <p><span className="text-primary">Sys:</span> Payload type identified: Smart Contract State</p>
              <p><span className="text-primary">AETH3R:</span> Calculating visual hierarchy...</p>
              <p><span className="text-primary">AETH3R:</span> Generating typography scale [Space Grotesk, Base: 16px, Ratio: 1.25]</p>
              <p><span className="text-primary">AETH3R:</span> Assembling datagrid components...</p>
              <p><span className="text-secondary">AETH3R:</span> Applying cyber-atelier aesthetic overlay.</p>
              <p><span className="text-primary">Sys:</span> Render complete. Time: 42ms</p>
            </div>
            
            <div className="absolute bottom-4 right-4 w-2 h-4 bg-primary animate-pulse" />
          </motion.div>
        </div>

      </div>
    </section>
  );
}
