import { motion } from "framer-motion";

const layers = [
  { name: "Visual Syntax", desc: "Typography scales, mathematical spacing, and color theory generated per-context." },
  { name: "Component DNA", desc: "Atomic elements that mutate intelligently based on container constraints." },
  { name: "Motion Physics", desc: "Spring-based physics models dictating all element interactions and transitions." },
  { name: "State Matrix", desc: "Predictive rendering of loading, empty, error, and success states before requested." }
];

export function Architecture() {
  return (
    <section className="py-32 relative bg-card/10">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
          <div>
            <h2 className="text-3xl md:text-5xl font-serif font-bold uppercase tracking-tight text-white mb-4">
              System Architecture
            </h2>
            <p className="text-muted-foreground font-sans max-w-xl">
              The foundational layers of AETH3R's visual generation engine.
            </p>
          </div>
          <div className="text-xs font-mono text-primary mt-6 md:mt-0 uppercase">
            Viewing: Core Subsystems
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {layers.map((layer, i) => (
            <motion.div
              key={layer.name}
              initial={{ opacity: 0, height: 0 }}
              whileInView={{ opacity: 1, height: "auto" }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="border-l border-primary/30 pl-6 py-4 relative group"
            >
              <div className="absolute top-0 left-[-1px] w-[2px] h-0 bg-primary group-hover:h-full transition-all duration-500" />
              <div className="text-primary font-mono text-xs mb-3">L{i+1}</div>
              <h3 className="text-lg font-bold font-sans text-foreground mb-2">{layer.name}</h3>
              <p className="text-sm text-muted-foreground">{layer.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
