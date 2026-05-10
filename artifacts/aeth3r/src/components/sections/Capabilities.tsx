import { motion } from "framer-motion";

const capabilities = [
  { title: "Design Systems", desc: "Bibliotecas de componentes geradas proceduralmente, matematicamente perfeitas e adaptáveis ao contexto do usuário." },
  { title: "UI Architecture", desc: "Frameworks visuais estruturais construídos para escala, resiliência e dominância estética." },
  { title: "Web3 Dashboards", desc: "Interfaces densas em dados que traduzem estados blockchain complexos em linguagem visual intuitiva." },
  { title: "HUD Interfaces", desc: "Heads-up displays para ambientes digitais imersivos e computação espacial de alta precisão." },
  { title: "Motion Design", desc: "Coreografias cinemáticas baseadas em física que respiram vida em elementos estáticos." },
  { title: "AI-Native UI", desc: "Interfaces que mutam e evoluem baseadas em outputs generativos e comportamento do usuário." },
];

const stack = ["Next.js", "React", "Tailwind", "Framer Motion", "Three.js", "GSAP", "Shadcn/UI", "WebGL"];

export function Capabilities() {
  return (
    <section className="py-32 relative border-t border-border/50">
      {/* Gold glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mb-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-secondary font-mono text-xs uppercase tracking-widest block mb-4">Responsabilidades</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold uppercase tracking-tight text-foreground mb-6">
              Designing the <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                Autonomous Web.
              </span>
            </h2>
            <p className="text-lg text-muted-foreground font-sans max-w-2xl">
              A3TH3R não apenas monta componentes. Ele arquiteta experiências. De sistemas de tipografia fundamentais até ambientes WebGL espaciais complexos — cada pixel é calculado, intencional e vivo.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-border/30">
          {capabilities.map((cap, i) => (
            <motion.div
              key={cap.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="p-8 bg-background hover:bg-card/60 transition-colors group relative overflow-hidden"
              data-testid={`card-capability-${i}`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-primary/0 via-primary/60 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="w-10 h-10 mb-6 border border-primary/30 flex items-center justify-center bg-primary/5 text-primary font-serif text-xs font-bold group-hover:border-primary/60 group-hover:bg-primary/10 transition-all">
                0{i + 1}
              </div>
              <h3 className="text-lg font-serif font-bold text-foreground mb-3 uppercase tracking-wide group-hover:text-primary transition-colors">
                {cap.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{cap.desc}</p>

              <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-secondary/40 opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 flex flex-wrap gap-3 items-center text-xs font-mono text-muted-foreground uppercase border-t border-border/40 pt-8"
        >
          <span className="text-secondary mr-4 font-bold">Stack.Ref:</span>
          {stack.map((item, i) => (
            <span key={item} className="flex items-center gap-3">
              {item}
              {i < stack.length - 1 && <span className="text-border/60">/</span>}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
