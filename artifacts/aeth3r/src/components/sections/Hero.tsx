import { motion } from "framer-motion";
import heroBg from "@/assets/hero-bg.png";
import brandManual from "@assets/ChatGPT_Image_10_de_mai._de_2026,_00_50_53_1778388861800.png";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="A3TH3R Holographic Command Center"
          className="w-full h-full object-cover opacity-20 mix-blend-screen"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/80 to-background" />
        <div className="absolute inset-0 bg-background/50 backdrop-blur-[2px]" />
      </div>

      {/* Animated grid lines */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: "linear-gradient(hsl(258 100% 65% / 0.3) 1px, transparent 1px), linear-gradient(90deg, hsl(258 100% 65% / 0.3) 1px, transparent 1px)",
          backgroundSize: "80px 80px"
        }} />
      </div>

      {/* Purple glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/8 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-secondary/6 blur-[80px] pointer-events-none" />

      <div className="container relative z-10 mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Left: text content */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <div className="inline-flex items-center mb-6 px-4 py-1.5 border border-primary/40 bg-primary/10 backdrop-blur-md">
                <span className="text-primary font-mono text-xs uppercase tracking-widest">Design System Intelligence</span>
              </div>

              <h1 className="text-6xl md:text-8xl lg:text-9xl font-serif font-black uppercase tracking-tight mb-4 leading-none">
                <span className="bg-clip-text text-transparent bg-gradient-to-br from-white via-primary/90 to-secondary/80 drop-shadow-[0_0_30px_rgba(122,77,255,0.4)]">
                  A3TH3R
                </span>
              </h1>

              <div className="flex items-center gap-3 mb-6 lg:justify-start justify-center">
                <div className="h-[1px] w-12 bg-secondary/60" />
                <span className="font-mono text-secondary text-xs uppercase tracking-widest">O Arquiteto Visual do Ecossistema ZENTR3</span>
                <div className="h-[1px] w-12 bg-secondary/60" />
              </div>

              <p className="text-lg md:text-xl text-foreground/70 font-sans max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed">
                Onde arte encontra inteligência. Transformando sistemas em experiências que conectam, emocionam e transcendem.
              </p>

              <motion.div
                className="flex gap-4 justify-center lg:justify-start flex-wrap"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 1 }}
              >
                <button
                  data-testid="button-initialize"
                  className="px-8 py-4 bg-primary text-primary-foreground font-serif font-bold uppercase tracking-wider text-sm hover:bg-primary/90 transition-all shadow-[0_0_30px_rgba(122,77,255,0.5)] hover:shadow-[0_0_50px_rgba(122,77,255,0.7)] relative group overflow-hidden"
                >
                  <span className="relative z-10">Initialize Sequence</span>
                  <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                </button>

                <button
                  data-testid="button-view-architecture"
                  className="px-8 py-4 border border-secondary/40 hover:border-secondary text-secondary font-serif uppercase tracking-wider text-sm transition-all hover:bg-secondary/10 backdrop-blur-sm"
                >
                  View Architecture
                </button>
              </motion.div>
            </motion.div>
          </div>

          {/* Right: mascot from brand manual */}
          <motion.div
            className="flex-shrink-0 lg:w-[340px] xl:w-[400px]"
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
          >
            <div className="relative">
              {/* Hexagonal border frame */}
              <div className="absolute -inset-4 border border-primary/20 rotate-3" />
              <div className="absolute -inset-2 border border-secondary/15 -rotate-2" />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 via-transparent to-secondary/10 z-10" />
              <img
                src={brandManual}
                alt="A3TH3R Brand Manual — Mascote"
                className="w-full rounded-sm object-cover aspect-[3/4] opacity-90"
                style={{ objectPosition: "30% 5%" }}
              />
              <div className="absolute bottom-0 inset-x-0 h-1/3 bg-gradient-to-t from-background to-transparent z-10" />
              {/* Corner accents */}
              <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-primary z-20" />
              <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-primary z-20" />
              <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-secondary z-20" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-secondary z-20" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* HUD data overlays */}
      <div className="absolute bottom-10 left-10 text-xs font-mono text-primary/50 flex-col gap-1 hidden md:flex">
        <span>SYS.STATUS: OPTIMAL</span>
        <span>CORE.TEMP: 32C</span>
        <span>SYNC.RATE: 99.9%</span>
      </div>

      <div className="absolute bottom-10 right-10 text-xs font-mono text-secondary/50 flex-col gap-1 hidden md:flex items-end">
        <span>ART + INTELLIGENCE</span>
        <span>HARMONIA + INOVACAO</span>
        <span>ESTETICA + SIGNIFICADO</span>
      </div>
    </section>
  );
}
