import { motion } from "framer-motion";

const capabilities = [
  { title: "Design Systems", desc: "Procedurally generated, mathematically perfect component libraries that adapt to user context." },
  { title: "UI Architecture", desc: "Structural visual frameworks built for scale, resilience, and aesthetic dominance." },
  { title: "Web3 Dashboards", desc: "Data-dense interfaces that translate complex blockchain states into intuitive visual language." },
  { title: "HUD Interfaces", desc: "Heads-up displays for immersive digital environments and spatial computing." },
  { title: "Motion Design", desc: "Cinematic, physics-based choreographies that breathe life into static elements." },
  { title: "AI-Native UI", desc: "Interfaces that mutate and evolve based on generative outputs and user behavior." }
];

export function Capabilities() {
  return (
    <section className="py-32 relative border-t border-border/50 bg-card/30">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mb-20">
          <h2 className="text-3xl md:text-5xl font-serif font-bold uppercase tracking-tight text-white mb-6">
            Designing the <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-primary">Autonomous Web.</span>
          </h2>
          <p className="text-lg text-muted-foreground font-sans">
            AETH3R doesn't just assemble components. It architects experiences. From foundational typography systems to complex WebGL spatial environments, every pixel is calculated, intentional, and alive.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((cap, i) => (
            <motion.div
              key={cap.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="p-8 border border-border bg-background/50 hover:bg-card/80 transition-colors group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="w-10 h-10 mb-6 rounded-none border border-primary/30 flex items-center justify-center bg-primary/5 text-primary font-mono text-xs">
                0{i + 1}
              </div>
              <h3 className="text-xl font-bold font-sans text-foreground mb-3">{cap.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{cap.desc}</p>
              
              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-primary/50 opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>

        <div className="mt-20 flex flex-wrap gap-3 items-center text-xs font-mono text-muted-foreground uppercase">
          <span className="text-primary mr-4">Stack.Ref:</span>
          <span>Next.js</span>
          <span className="text-border">/</span>
          <span>React</span>
          <span className="text-border">/</span>
          <span>Tailwind</span>
          <span className="text-border">/</span>
          <span>Framer Motion</span>
          <span className="text-border">/</span>
          <span>Three.js</span>
          <span className="text-border">/</span>
          <span>GSAP</span>
          <span className="text-border">/</span>
          <span>WebGL</span>
        </div>
      </div>
    </section>
  );
}
