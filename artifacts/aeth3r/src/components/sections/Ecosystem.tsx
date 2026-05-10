import { motion } from "framer-motion";

const nodes = [
  { name: "KERN3L", role: "Coordinator", active: false },
  { name: "BR1DG3", role: "User Interface", active: false },
  { name: "AETH3R", role: "Visual Architect", active: true },
  { name: "LEXANDR", role: "Research", active: false },
  { name: "FORGE3", role: "Engineering", active: false },
  { name: "VECTOR", role: "Strategy", active: false },
  { name: "LAUNCHR", role: "Publishing", active: false },
];

const orbitNodes = [
  { name: "KERN3L", angle: 0 },
  { name: "BR1DG3", angle: 51 },
  { name: "LEXANDR", angle: 103 },
  { name: "FORGE3", angle: 154 },
  { name: "VECTOR", angle: 205 },
  { name: "LAUNCHR", angle: 257 },
];

export function Ecosystem() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-4 flex flex-col lg:flex-row gap-16 items-center">
        
        <div className="lg:w-1/2">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative aspect-square w-full max-w-md mx-auto"
          >
            {/* Outer ring */}
            <div className="absolute inset-0 rounded-full border border-primary/20 animate-[spin_20s_linear_infinite]" />
            <div className="absolute inset-4 rounded-full border border-secondary/15 animate-[spin_15s_linear_infinite_reverse]" />
            <div className="absolute inset-8 rounded-full border border-primary/10" />

            {/* Grid lines */}
            <div className="absolute inset-0 rounded-full overflow-hidden">
              <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-primary/10" />
              <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-primary/10" />
            </div>

            {/* Glow background */}
            <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(0,245,255,0.05)_0%,transparent_70%)]" />

            {/* Orbit nodes */}
            {orbitNodes.map((node) => {
              const rad = (node.angle * Math.PI) / 180;
              const r = 42; // % radius
              const x = 50 + r * Math.cos(rad);
              const y = 50 + r * Math.sin(rad);
              return (
                <div
                  key={node.name}
                  className="absolute flex items-center justify-center"
                  style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}
                >
                  <div className="w-14 h-14 rounded-full bg-background border border-border flex items-center justify-center text-[9px] font-mono text-muted-foreground hover:border-primary/50 hover:text-primary/80 transition-colors">
                    {node.name}
                  </div>
                </div>
              );
            })}

            {/* Center node — AETH3R */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-background border border-primary flex items-center justify-center rounded-full shadow-[0_0_30px_rgba(0,245,255,0.3)] z-10">
              <span className="font-serif font-bold text-primary text-xs tracking-wider">AETH3R</span>
            </div>
          </motion.div>
        </div>

        <div className="lg:w-1/2">
          <h2 className="text-3xl md:text-4xl font-serif font-bold uppercase tracking-tight text-white mb-8">
            The ZENTR3 <br/>Ecosystem
          </h2>
          
          <p className="text-muted-foreground mb-12 max-w-lg">
            AETH3R operates as the visual synthesis engine within the ZENTR3 collective. It translates the logic of KERN3L, the research of LEXANDR, and the engineering of FORGE3 into profound digital experiences.
          </p>

          <div className="flex flex-col gap-4">
            {nodes.map((node) => (
              <div 
                key={node.name}
                className={`flex items-center justify-between p-4 border ${node.active ? 'border-primary bg-primary/5' : 'border-border/40 bg-card/20'} backdrop-blur-sm`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-2 h-2 ${node.active ? 'bg-primary shadow-[0_0_10px_rgba(0,245,255,0.8)]' : 'bg-muted-foreground/30'} rounded-full`} />
                  <span className={`font-mono font-bold tracking-wider ${node.active ? 'text-primary' : 'text-foreground'}`}>{node.name}</span>
                </div>
                <span className={`text-xs font-mono uppercase ${node.active ? 'text-primary/80' : 'text-muted-foreground'}`}>{node.role}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
