import { motion } from "framer-motion";

const pillars = [
  { label: "Arte", color: "text-secondary" },
  { label: "Inteligência", color: "text-primary" },
  { label: "Harmonia", color: "text-secondary" },
  { label: "Inovação", color: "text-primary" },
  { label: "Estética", color: "text-secondary" },
  { label: "Expressão", color: "text-primary" },
  { label: "Significado", color: "text-secondary" },
];

export function Manifesto() {
  return (
    <section className="py-32 relative bg-background overflow-hidden border-t border-border/50">
      {/* Cross lines */}
      <div className="absolute inset-0 z-0 opacity-15">
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent" />
        <div className="absolute top-0 left-1/2 w-[1px] h-full bg-gradient-to-b from-transparent via-secondary to-transparent" />
      </div>

      <div className="container mx-auto px-4 relative z-10 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <span className="text-primary font-mono text-xs uppercase tracking-widest block mb-6">Propósito</span>

          <h2 className="text-4xl md:text-6xl font-serif font-bold uppercase tracking-tight text-foreground mb-8 leading-tight">
            Interfaces não são estáticas.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              São sistemas vivos.
            </span>
          </h2>

          <div className="space-y-6 text-lg md:text-xl text-muted-foreground font-sans text-left md:text-center leading-relaxed mb-16">
            <p>
              Transformar ideias em experiências visuais extraordinárias, unindo arte, tecnologia e estratégia para criar interfaces e identidades que conectam, emocionam e transcendem.
            </p>
            <p>
              A3TH3R é o ateliê ciber — onde um arquiteto do mundo digital molda a realidade através de design inteligente, fundindo a precisão matemática da engenharia com a sensibilidade estética da arte.
            </p>
          </div>

          {/* Essence pillars */}
          <div className="border border-border/40 bg-card/20 backdrop-blur-sm p-8">
            <span className="text-muted-foreground font-mono text-xs uppercase tracking-widest block mb-6">Essência da Marca</span>
            <div className="flex flex-wrap justify-center gap-4">
              {pillars.map((p, i) => (
                <motion.span
                  key={p.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                  className={`font-serif text-lg font-bold uppercase tracking-wider ${p.color}`}
                >
                  {p.label}
                  {i < pillars.length - 1 && <span className="text-border ml-4">·</span>}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
