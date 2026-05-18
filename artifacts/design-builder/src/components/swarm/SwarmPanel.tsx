import { useState } from "react";
import type { DesignSystem } from "@/lib/designSystem";

interface AgentSuggestion {
  agentName: string;
  description: string;
  changes: Partial<DesignSystem>;
  reasoning: string;
}

interface CritiqueItem {
  agentName: string;
  severity: "low" | "medium" | "high";
  category: string;
  message: string;
  suggestion: string;
}

interface SwarmResult {
  success: boolean;
  result: {
    suggestions: AgentSuggestion[];
    critique: CritiqueItem[];
    finalDesign?: DesignSystem;
  };
}

interface SwarmPanelProps {
  ds: DesignSystem;
  onApplyDesign: (design: Partial<DesignSystem>) => void;
}

const AGENT_ICONS: Record<string, string> = {
  "Brand Strategist": "🎯",
  "Color Palette Agent": "🎨",
  "Typography Agent": "🔤",
  "Component Designer": "🧩",
  "Web3 Specialist": "⛓️",
  "Layout Architect": "📐",
  "Design Critique": "🔍",
  "Accessibility Agent": "♿",
  "Consistency Agent": "⚖️",
  "Web3 UX Critique": "🔌",
};

export function SwarmPanel({ ds, onApplyDesign }: SwarmPanelProps) {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SwarmResult["result"] | null>(null);
  const [error, setError] = useState("");

  async function handleGenerate() {
    if (!prompt.trim()) return;
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch("/api/swarm/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: prompt.trim(), mode: "full" }),
      });
      const data: SwarmResult = await res.json();

      if (!data.success) throw new Error("Swarm request failed");
      setResult(data.result);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to run swarm agents");
    } finally {
      setLoading(false);
    }
  }

  function applySuggestion(suggestion: AgentSuggestion) {
    onApplyDesign(suggestion.changes);
  }

  function applyAll() {
    if (result?.finalDesign) {
      onApplyDesign(result.finalDesign);
    }
  }

  const severityColor = (s: string) => {
    switch (s) {
      case "high": return "text-red-400 border-red-800 bg-red-900/20";
      case "medium": return "text-yellow-400 border-yellow-800 bg-yellow-900/20";
      default: return "text-blue-400 border-blue-800 bg-blue-900/20";
    }
  };

  return (
    <div className="flex flex-col h-full bg-sidebar border-l border-border">
      <div className="px-3 pt-3 pb-2 border-b border-border">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-1">A3TH3R Swarm</p>
        <p className="text-[10px] text-muted-foreground">Agentes IA de design</p>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin px-3 py-2 space-y-3">
        {!result && !loading && !error && (
          <p className="text-xs text-muted-foreground/60 text-center py-8">
            Descreva seu projeto Web3<br />para os agentes criarem um design
          </p>
        )}

        {loading && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground py-4 justify-center">
            <span className="animate-spin w-3 h-3 border border-primary border-t-transparent rounded-full inline-block" />
            Agentes trabalhando...
          </div>
        )}

        {error && (
          <div className="text-xs text-red-400 bg-red-900/10 border border-red-800 rounded p-2">
            {error}
          </div>
        )}

        {result?.suggestions.map((s, i) => (
          <div key={`sug-${i}`} className="border border-border rounded p-2.5 bg-card/50">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-semibold text-foreground">
                {AGENT_ICONS[s.agentName] || "🤖"} {s.agentName}
              </span>
              <button
                onClick={() => applySuggestion(s)}
                className="text-[10px] text-primary hover:text-primary/80 font-semibold uppercase tracking-widest"
              >
                Apply
              </button>
            </div>
            <p className="text-[11px] text-muted-foreground mb-1">{s.description}</p>
            <p className="text-[10px] text-muted-foreground/60 italic">{s.reasoning}</p>
          </div>
        ))}

        {result?.finalDesign && result.suggestions.length > 0 && (
          <button
            onClick={applyAll}
            className="w-full py-1.5 text-xs font-semibold uppercase tracking-widest bg-primary text-white rounded hover:bg-primary/90 transition-colors"
          >
            Apply All Changes
          </button>
        )}

        {result?.critique && result.critique.length > 0 && (
          <div className="pt-2 border-t border-border">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-2">Críticas & Sugestões</p>
            {result.critique.map((c, i) => (
              <div key={`crit-${i}`} className={`border rounded p-2 mb-1.5 ${severityColor(c.severity)}`}>
                <div className="flex items-center justify-between mb-0.5">
                  <span className="text-[10px] font-semibold uppercase">{c.agentName}</span>
                  <span className="text-[9px] uppercase opacity-70">{c.severity}</span>
                </div>
                <p className="text-[11px]">{c.message}</p>
                <p className="text-[10px] opacity-70 mt-0.5">💡 {c.suggestion}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="border-t border-border p-3">
        <div className="flex gap-2">
          <input
            type="text"
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleGenerate()}
            placeholder="Ex: DeFi protocol with purple theme..."
            className="flex-1 bg-input border border-border rounded px-2 py-1.5 text-xs text-foreground placeholder:text-muted-foreground/50 outline-none focus:border-primary"
          />
          <button
            onClick={handleGenerate}
            disabled={loading || !prompt.trim()}
            className="px-2.5 py-1.5 text-xs font-semibold bg-primary text-white rounded hover:bg-primary/90 disabled:opacity-40 transition-colors"
          >
            Go
          </button>
        </div>
      </div>
    </div>
  );
}
