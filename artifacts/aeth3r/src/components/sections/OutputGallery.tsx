import { motion } from "framer-motion";

const outputs = [
  "Typography Rulesets",
  "Color Extraction",
  "Spatial Rhythms",
  "Interactive Feedback",
  "Data Visualization",
  "Form Architecture",
  "Navigation States",
  "Error Boundaries",
  "Motion Choreography",
  "Icon Systems",
  "Grid Frameworks",
  "Component Libraries",
];

const applications = [
  { label: "Logotipo Principal", value: "A3TH3R — Design System Intelligence" },
  { label: "Versão Secundária", value: "A + A3TH3R (marca simbólica)" },
  { label: "Tipografia Títulos", value: "Orbitron — Bold / Black" },
  { label: "Tipografia Corpo", value: "Inter — Regular / Medium" },
  { label: "Tipografia Código", value: "JetBrains Mono" },
];

export function OutputGallery() {
  return (
    <section className="py-32 relative border-t border-border/50 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-20">
          {/* Left: system outputs */}
          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="text-secondary font-mono text-xs uppercase tracking-widest block mb-4">Elementos do Sistema</span>
              <h2 className="text-3xl md:text-5xl font-serif font-bold uppercase tracking-tight text-foreground mb-12">
                System Outputs
              </h2>
            </motion.div>

            <div className="flex flex-wrap gap-3">
              {outputs.map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.04 }}
                  className="px-5 py-2.5 border border-border/60 bg-card/20 backdrop-blur-sm text-foreground font-mono text-sm hover:border-primary hover:text-primary hover:bg-primary/8 transition-all cursor-default"
                  data-testid={`tag-output-${i}`}
                >
                  {item}
                </motion.div>
              ))}
            </div>

            {/* HUD component display */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-12 border border-border/40 bg-card/30 p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs text-primary uppercase tracking-widest">Componentes HUD</span>
                <span className="font-mono text-xs text-secondary">78% SYNC</span>
              </div>
              <div className="flex gap-2 items-end h-12">
                {[40, 65, 30, 80, 55, 90, 45, 70, 35, 85, 60, 95].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-gradient-to-t from-primary to-secondary/60 rounded-sm opacity-80"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
              <div className="mt-4 h-[1px] w-full bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
            </motion.div>
          </div>

          {/* Right: brand applications */}
          <div className="lg:w-80 flex-shrink-0">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="text-secondary font-mono text-xs uppercase tracking-widest block mb-4">Manual de Marca</span>
              <h3 className="text-xl font-serif font-bold uppercase tracking-tight text-foreground mb-8">Aplicações</h3>

              <div className="space-y-4">
                {applications.map((app, i) => (
                  <div key={i} className="border-l-2 border-primary/30 pl-4 group hover:border-primary transition-colors">
                    <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest block mb-1 group-hover:text-secondary transition-colors">
                      {app.label}
                    </span>
                    <span className="text-sm text-foreground/80 font-sans">{app.value}</span>
                  </div>
                ))}
              </div>

              {/* Taglines */}
              <div className="mt-10 pt-8 border-t border-border/40">
                <span className="text-muted-foreground font-mono text-xs uppercase tracking-widest block mb-4">Taglines</span>
                <div className="space-y-3">
                  {[
                    "Designing the Autonomous Web.",
                    "Where Interfaces Become Intelligence.",
                    "AI-Native Experience Architecture.",
                    "Beyond Interfaces.",
                  ].map((tagline, i) => (
                    <p key={i} className="font-serif text-sm text-foreground/70 italic border-l border-secondary/30 pl-3 hover:text-secondary hover:border-secondary transition-colors">
                      "{tagline}"
                    </p>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
