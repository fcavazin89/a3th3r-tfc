import { motion } from "framer-motion";

const components = [
  "Typography Rulesets", "Color Extraction", "Spatial Rhythms", "Interactive Feedback", 
  "Data Visualization", "Form Architecture", "Navigation States", "Error Boundaries"
];

export function OutputGallery() {
  return (
    <section className="py-32 relative border-t border-border/50">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-5xl font-serif font-bold uppercase tracking-tight text-white mb-16">
          System Outputs
        </h2>

        <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
          {components.map((item, i) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="px-6 py-3 border border-border/60 bg-card/20 backdrop-blur-sm text-foreground font-mono text-sm hover:border-primary hover:text-primary transition-colors cursor-default"
            >
              {item}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
