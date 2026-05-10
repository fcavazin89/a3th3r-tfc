import { motion } from "framer-motion";

const logLines = [
  { prefix: "Sys:", text: "Ingesting payload from KERN3L...", color: "text-primary" },
  { prefix: "Sys:", text: "Payload type identified: Smart Contract State", color: "text-primary" },
  { prefix: "A3TH3R:", text: "Analisando densidade e estrutura de dados...", color: "text-secondary" },
  { prefix: "A3TH3R:", text: "Generating typography scale [Orbitron, Base: 16px, Ratio: 1.25]", color: "text-secondary" },
  { prefix: "A3TH3R:", text: "Palette extraction → Picasso Purple + Da Vinci Gold", color: "text-secondary" },
  { prefix: "A3TH3R:", text: "Assembling datagrid components...", color: "text-secondary" },
  { prefix: "A3TH3R:", text: "Applying Van Gogh Blue accent system.", color: "text-primary" },
  { prefix: "Sys:", text: "Render complete. Time: 42ms", color: "text-primary" },
];

const abilities = [
  "Analisa densidade e estrutura de dados",
  "Seleciona paradigmas de UI otimais",
  "Gera árvores de componentes responsivos",
  "Aplica coreografia de motion contextual",
  "Mantém consistência de branding global",
];

export function Intelligence() {
  return (
    <section className="py-32 relative overflow-hidden bg-background">
      {/* Purple glow left */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-64 h-96 bg-primary/8 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center gap-16">
        <div className="md:w-1/2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-secondary font-mono text-xs uppercase tracking-widest block mb-4">Estilo Visual</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold uppercase tracking-tight text-foreground mb-6">
              AI-Native<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                Experience Architecture
              </span>
            </h2>
            <p className="text-lg text-muted-foreground font-sans mb-8 leading-relaxed">
              A3TH3R não aplica estilos — ele compreende o significado semântico dos dados. Artístico, geométrico, técnico, elegante, futurista e expressivo em cada decisão visual.
            </p>

            <ul className="space-y-3 font-mono text-sm text-foreground/80">
              {abilities.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <span className="text-secondary font-bold">[{'>'}]</span>
                  {item}
                </motion.li>
              ))}
            </ul>

            {/* Personality traits */}
            <div className="mt-10 pt-8 border-t border-border/40">
              <span className="text-muted-foreground font-mono text-xs uppercase tracking-widest block mb-4">Tom de Voz</span>
              <div className="flex flex-wrap gap-2">
                {["Criativo", "Inspirador", "Inteligente", "Sofisticado", "Humano"].map((trait) => (
                  <span key={trait} className="px-3 py-1 border border-primary/30 bg-primary/8 text-primary text-xs font-mono uppercase tracking-wider">
                    {trait}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <div className="md:w-1/2 w-full">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="border border-border/50 bg-card p-6 font-mono text-xs md:text-sm text-muted-foreground overflow-hidden relative shadow-[0_0_60px_rgba(122,77,255,0.1)]"
          >
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-primary via-secondary to-primary" />

            <div className="flex gap-2 mb-4 border-b border-border/50 pb-4 items-center">
              <div className="w-3 h-3 rounded-full bg-destructive/30 border border-destructive/50" />
              <div className="w-3 h-3 rounded-full bg-secondary/30 border border-secondary/50" />
              <div className="w-3 h-3 rounded-full bg-primary/30 border border-primary/50" />
              <span className="ml-auto text-primary/50 text-xs">a3th3r_process.log</span>
            </div>

            <div className="space-y-2">
              {logLines.map((line, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                >
                  <span className={`${line.color} font-bold`}>{line.prefix}</span>{" "}
                  <span className="opacity-80">{line.text}</span>
                </motion.p>
              ))}
            </div>

            <div className="absolute bottom-4 right-4 w-2 h-4 bg-primary animate-pulse" />
          </motion.div>

          {/* Color palette display */}
          <div className="mt-4 grid grid-cols-5 gap-1">
            {[
              { name: "Van Gogh Blue", hex: "#1B3A5F", bg: "bg-[#1B3A5F]" },
              { name: "Picasso Purple", hex: "#7A4DFF", bg: "bg-[#7A4DFF]" },
              { name: "Da Vinci Gold", hex: "#D4AF37", bg: "bg-[#D4AF37]" },
              { name: "Aged Paper", hex: "#F0E8D0", bg: "bg-[#F0E8D0]" },
              { name: "Graphite", hex: "#0D0D14", bg: "bg-[#0D0D14] border border-border/60" },
            ].map((color) => (
              <div key={color.name} className="group">
                <div className={`h-10 ${color.bg} transition-all group-hover:h-14`} />
                <div className="pt-1">
                  <p className="font-mono text-[9px] text-muted-foreground truncate">{color.name}</p>
                  <p className="font-mono text-[9px] text-muted-foreground/60">{color.hex}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
