import { motion } from "framer-motion";

const agents = [
  { name: "KERN3L", role: "Core Orchestrator", desc: "Coordena todo o ecossistema e delega tarefas estratégicas.", angle: 0, color: "border-primary/50 text-primary" },
  { name: "BR1DG3", role: "Interface Usuário", desc: "Entende o usuário e direciona as necessidades visuais.", angle: 51, color: "border-secondary/50 text-secondary" },
  { name: "LEXANDR", role: "Pesquisa Profunda", desc: "Fornece dados e insights para fundamentação.", angle: 103, color: "border-primary/50 text-primary" },
  { name: "FORGE3", role: "Engenharia", desc: "Transforma design em interfaces funcionais e escaláveis.", angle: 154, color: "border-secondary/50 text-secondary" },
  { name: "VECTOR", role: "Estratégia", desc: "Comunica valor e estratégia de posicionamento ao mercado.", angle: 205, color: "border-primary/50 text-primary" },
  { name: "GROWTH3", role: "Crescimento", desc: "Amplifica a estratégia visual para crescimento acelerado.", angle: 257, color: "border-secondary/50 text-secondary" },
  { name: "CAPITAL3", role: "Funding", desc: "Cria interfaces transparentes para investidores.", angle: 308, color: "border-primary/50 text-primary" },
  { name: "LAUNCHR", role: "Lançamento", desc: "Entrega experiências visuais com impacto no lançamento.", angle: 360, color: "border-secondary/50 text-secondary" },
];

export function Ecosystem() {
  return (
    <section className="py-32 relative overflow-hidden border-t border-border/50">
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 flex flex-col lg:flex-row gap-16 items-center">
        {/* Orbital diagram */}
        <div className="lg:w-1/2 flex-shrink-0">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative aspect-square w-full max-w-md mx-auto"
          >
            {/* Rings */}
            <div className="absolute inset-0 rounded-full border border-primary/15 animate-[spin_30s_linear_infinite]" />
            <div className="absolute inset-6 rounded-full border border-secondary/12 animate-[spin_20s_linear_infinite_reverse]" />
            <div className="absolute inset-12 rounded-full border border-primary/10" />

            {/* Cross hairs */}
            <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/15 to-transparent" />
            <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-secondary/15 to-transparent" />

            {/* Radial glow */}
            <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(122,77,255,0.08)_0%,transparent_70%)]" />

            {/* Orbit nodes */}
            {agents.map((agent) => {
              const rad = (agent.angle * Math.PI) / 180;
              const r = 41;
              const x = 50 + r * Math.cos(rad);
              const y = 50 + r * Math.sin(rad);
              return (
                <div
                  key={agent.name}
                  className="absolute flex items-center justify-center"
                  style={{ left: `${x}%`, top: `${y}%`, transform: "translate(-50%, -50%)" }}
                >
                  <div className={`w-12 h-12 rounded-full bg-background border ${agent.color} flex items-center justify-center text-[8px] font-mono font-bold hover:scale-110 transition-transform cursor-default`}>
                    {agent.name.replace(/[0-9]/g, (d) => d)}
                  </div>
                </div>
              );
            })}

            {/* Center — A3TH3R */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-background border-2 border-primary flex flex-col items-center justify-center rounded-full shadow-[0_0_40px_rgba(122,77,255,0.4)] z-10">
              <span className="font-serif font-black text-primary text-[10px] tracking-wider">A3TH3R</span>
              <div className="w-4 h-[1px] bg-secondary/60 mt-1" />
            </div>
          </motion.div>
        </div>

        {/* Agent list */}
        <div className="lg:w-1/2">
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-secondary font-mono text-xs uppercase tracking-widest block mb-4">Posicionamento no Ecossistema</span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold uppercase tracking-tight text-foreground mb-6">
              O Ecossistema<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">ZENTR3</span>
            </h2>
            <p className="text-muted-foreground mb-10 max-w-lg leading-relaxed">
              A3TH3R opera como motor de síntese visual no coletivo ZENTR3. Traduz a lógica do KERN3L, a pesquisa do LEXANDR e a engenharia do FORGE3 em experiências digitais profundas.
            </p>

            <div className="flex flex-col gap-2">
              {agents.map((agent, i) => (
                <motion.div
                  key={agent.name}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className={`flex items-center justify-between p-3 border border-border/40 bg-card/20 backdrop-blur-sm hover:border-primary/30 hover:bg-primary/5 transition-all group`}
                  data-testid={`node-agent-${agent.name}`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-1.5 h-1.5 rounded-full ${i % 2 === 0 ? 'bg-primary' : 'bg-secondary'}`} />
                    <span className="font-mono font-bold tracking-wider text-foreground text-sm group-hover:text-primary transition-colors">{agent.name}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono uppercase text-muted-foreground group-hover:text-foreground/70 transition-colors">{agent.role}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
