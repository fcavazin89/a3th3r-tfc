import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.png";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="AETH3R Holographic Command Center" 
          className="w-full h-full object-cover opacity-30 mix-blend-screen"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/80 to-background" />
        <div className="absolute inset-0 bg-background/40 backdrop-blur-[2px]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-md">
            <span className="text-primary font-mono text-xs uppercase tracking-widest">Design System Intelligence</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-9xl font-serif font-bold uppercase tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-primary/80 to-secondary/80 drop-shadow-[0_0_15px_rgba(0,245,255,0.3)]">
            AETH3R
          </h1>
          
          <p className="text-xl md:text-2xl text-foreground/80 font-sans max-w-2xl mx-auto mb-10 leading-relaxed">
            The Visual Layer of ZENTR3. Autonomous UI Architecture. Where Interfaces Become Intelligence.
          </p>

          <motion.div 
            className="flex gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
          >
            <button className="px-8 py-4 bg-primary text-primary-foreground font-mono font-bold uppercase tracking-wider text-sm hover:bg-primary/90 transition-colors shadow-[0_0_20px_rgba(0,245,255,0.4)] relative group overflow-hidden">
              <span className="relative z-10">Initialize Sequence</span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            </button>
            
            <button className="px-8 py-4 border border-border hover:border-primary/50 text-foreground font-mono uppercase tracking-wider text-sm transition-all hover:bg-white/5 backdrop-blur-sm">
              View Architecture
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative cyber elements */}
      <div className="absolute bottom-10 left-10 text-xs font-mono text-primary/50 flex flex-col gap-1 hidden md:flex">
        <span>SYS.STATUS: OPTIMAL</span>
        <span>CORE.TEMP: 32C</span>
        <span>SYNC.RATE: 99.9%</span>
      </div>
    </section>
  );
}
