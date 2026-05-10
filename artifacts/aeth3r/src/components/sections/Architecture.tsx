import { motion } from "framer-motion";

const layers = [
  { name: "Visual Syntax", desc: "Escalas tipográficas, espaçamento matemático e teoria das cores gerados por contexto." },
  { name: "Component DNA", desc: "Elementos atômicos que mutam inteligentemente com base nas restrições do container." },
  { name: "Motion Physics", desc: "Modelos de física baseados em spring ditando todas as interações e transições." },
  { name: "State Matrix", desc: "Renderização preditiva de estados de loading, empty, error e success antes mesmo de solicitados." }
];

const visualStyles = [
  { label: "Artístico", active: true },
  { label: "Geométrico", active: false },
  { label: "Técnico", active: false },
  { label: "Elegante", active: true },
  { label: "Futurista", active: true },
  { label: "Expressivo", active: false },
];

export function Architecture() {
  return (
    <section className="py-32 relative bg-card/10 border-t border-border/50">
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-secondary/6 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-secondary font-mono text-xs uppercase tracking-widest block mb-4">Arquitetura do Sistema</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold uppercase tracking-tight text-foreground mb-4">
              System Architecture
            </h2>
            <p className="text-muted-foreground font-sans max-w-xl">
              As camadas fundamentais do motor de geração visual do A3TH3R.
            </p>
          </motion.div>
          <div className="text-xs font-mono text-primary mt-6 md:mt-0 uppercase tracking-wider">
            Viewing: Core Subsystems
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-px bg-border/30 mb-16">
          {layers.map((layer, i) => (
            <motion.div
              key={layer.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="bg-background hover:bg-card/60 p-8 relative group overflow-hidden transition-colors"
              data-testid={`card-layer-${i}`}
            >
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-primary/0 via-primary to-primary/0 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              <div className="text-secondary font-mono text-xs font-bold mb-4 tracking-widest">L{i + 1}</div>
              <h3 className="text-lg font-serif font-bold text-foreground mb-3 uppercase tracking-wide">{layer.name}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{layer.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Visual styles */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="border border-border/40 bg-card/20 p-8"
        >
          <span className="text-muted-foreground font-mono text-xs uppercase tracking-widest block mb-6">Estilo Visual</span>
          <div className="flex flex-wrap gap-3">
            {visualStyles.map((style) => (
              <div
                key={style.label}
                className={`px-5 py-2 border font-serif text-sm uppercase tracking-widest transition-all ${
                  style.active
                    ? "border-primary bg-primary/10 text-primary shadow-[0_0_15px_rgba(122,77,255,0.2)]"
                    : "border-border/40 text-muted-foreground hover:border-secondary/40 hover:text-secondary"
                }`}
              >
                {style.label}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
