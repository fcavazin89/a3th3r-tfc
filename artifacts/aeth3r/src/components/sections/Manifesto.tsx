import { motion } from "framer-motion";

export function Manifesto() {
  return (
    <section className="py-32 relative bg-background overflow-hidden border-t border-border/50">
      <div className="absolute inset-0 z-0 opacity-20">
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
          <span className="text-primary font-mono text-xs uppercase tracking-widest block mb-6">Sys.Directive</span>
          
          <h2 className="text-4xl md:text-6xl font-serif font-bold uppercase tracking-tight text-white mb-10 leading-tight">
            Interfaces are not static. <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">They are living systems.</span>
          </h2>
          
          <div className="space-y-6 text-lg md:text-xl text-muted-foreground font-sans text-left md:text-center leading-relaxed">
            <p>
              We have moved beyond the era of templates and fixed layouts. The autonomous web requires interfaces that understand intent, adapt to context, and render logic into profound visual experiences.
            </p>
            <p>
              AETH3R is the bridge between raw computational power and human perception. It is a sentient design system—a cyber atelier that generates structure, rhythm, and motion without manual intervention.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
