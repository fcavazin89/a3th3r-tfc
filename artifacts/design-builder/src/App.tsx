import { useState, useCallback } from "react";
import { Sidebar } from "@/components/Sidebar";
import { Canvas } from "@/components/Canvas";
import { CodePanel } from "@/components/CodePanel";
import { PageBuilder } from "@/components/PageBuilder";
import { SwarmPanel } from "@/components/swarm/SwarmPanel";
import { DesignSystem, defaultDesignSystem } from "@/lib/designSystem";
import { presets } from "@/lib/presets";

type Mode = 'system' | 'builder';

export default function App() {
  const [mode, setMode] = useState<Mode>('builder');
  const [ds, setDs] = useState<DesignSystem>(defaultDesignSystem);
  const [showSwarm, setShowSwarm] = useState(false);

  const update = useCallback(<K extends keyof DesignSystem>(key: K, value: DesignSystem[K]) => {
    setDs(prev => ({ ...prev, [key]: value }));
  }, []);

  const applyPreset = useCallback((preset: DesignSystem["preset"]) => {
    const p = presets[preset];
    setDs(prev => ({
      ...prev,
      preset,
      primaryHue: p.primaryHue,
      primarySat: p.primarySat,
      headingFont: p.headingFont,
      bodyFont: p.bodyFont,
      radius: p.radius,
    }));
  }, []);

  const updateComponents = useCallback((key: keyof DesignSystem["components"], value: boolean) => {
    setDs(prev => ({ ...prev, components: { ...prev.components, [key]: value } }));
  }, []);

  const applySwarmDesign = useCallback((design: Partial<DesignSystem>) => {
    setDs(prev => ({ ...prev, ...design }));
    setShowSwarm(false);
  }, []);

  return (
    <div className="h-full flex flex-col overflow-hidden bg-background">
      {/* Header */}
      <header className="flex-none h-11 border-b border-border flex items-center px-4 gap-4 bg-sidebar z-10">
        <span className="font-serif text-base font-bold tracking-widest text-primary" style={{ fontFamily: "'Orbitron', sans-serif", letterSpacing: '0.08em', fontSize: 13 }}>A3TH3R</span>
        <div className="w-px h-4 bg-border" />
        <input
          type="text"
          value={ds.brandName}
          onChange={e => update("brandName", e.target.value)}
          className="flex-1 max-w-52 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none border-none focus:ring-0"
          placeholder="Nome da marca..."
        />

        {/* Mode Toggle */}
        <div className="flex items-center rounded border border-border overflow-hidden ml-2">
          <button
            onClick={() => setMode('builder')}
            className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-widest transition-colors ${
              mode === 'builder'
                ? 'bg-primary text-white'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Page Builder
          </button>
          <button
            onClick={() => setMode('system')}
            className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-widest transition-colors border-l border-border ${
              mode === 'system'
                ? 'bg-primary text-white'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Design System
          </button>
        </div>

        <div className="ml-auto flex items-center gap-3">
          {/* Design system quick controls - visible in both modes */}
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <div
              className="w-4 h-4 rounded-full border border-border cursor-pointer"
              style={{ background: `hsl(${ds.primaryHue}, ${ds.primarySat}%, 55%)` }}
              title="Cor principal"
            />
            <span className="font-mono hidden sm:inline">{ds.headingFont}</span>
          </div>
          {mode === 'builder' && (
            <span className="text-xs text-muted-foreground/60 hidden md:inline">
              ← Tokens aplicados em tempo real
            </span>
          )}
          <button
            onClick={() => setShowSwarm(!showSwarm)}
            className={`px-2.5 py-1 text-xs font-semibold uppercase tracking-widest rounded border transition-colors ${
              showSwarm
                ? 'bg-primary text-white border-primary'
                : 'border-border text-muted-foreground hover:text-foreground'
            }`}
          >
            {showSwarm ? 'Close AI' : 'AI Swarm'}
          </button>
        </div>
      </header>

      {/* Body */}
      <div className="flex-1 flex overflow-hidden">
        {mode === 'system' ? (
          <>
            <Sidebar ds={ds} update={update} applyPreset={applyPreset} updateComponents={updateComponents} />
            <Canvas ds={ds} />
            <div className="flex">
              <CodePanel ds={ds} />
              {showSwarm && (
                <div style={{ width: 280 }}>
                  <SwarmPanel ds={ds} onApplyDesign={applySwarmDesign} />
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            {/* Thin design system controls sidebar in builder mode */}
            <DesignSystemQuickPanel ds={ds} update={update} applyPreset={applyPreset} />
            <PageBuilder ds={ds} />
            {showSwarm && (
              <div style={{ width: 280 }}>
                <SwarmPanel ds={ds} onApplyDesign={applySwarmDesign} />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

interface QuickPanelProps {
  ds: DesignSystem;
  update: <K extends keyof DesignSystem>(key: K, value: DesignSystem[K]) => void;
  applyPreset: (preset: DesignSystem["preset"]) => void;
}

const PRESET_LABELS: Record<DesignSystem["preset"], string> = {
  minimal: "Minimal",
  bold: "Bold",
  elegant: "Elegant",
  technical: "Tech",
  futuristic: "Futuristic",
  artistic: "Artistic",
};

function DesignSystemQuickPanel({ ds, update, applyPreset }: QuickPanelProps) {
  return (
    <aside className="flex-none border-r border-border bg-sidebar overflow-y-auto scrollbar-thin" style={{ width: 160 }}>
      <div className="px-3 pt-3 pb-2 border-b border-border">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2.5">Tokens</p>

        <div className="mb-3">
          <p className="text-xs text-muted-foreground/70 uppercase tracking-widest mb-1.5" style={{ fontSize: 10 }}>Preset</p>
          <div className="grid grid-cols-2 gap-1">
            {(Object.keys(PRESET_LABELS) as DesignSystem["preset"][]).map(p => (
              <button
                key={p}
                onClick={() => applyPreset(p)}
                className={`px-1.5 py-1 text-xs rounded border transition-colors ${
                  ds.preset === p
                    ? "border-primary text-primary bg-primary/10"
                    : "border-border text-muted-foreground hover:text-foreground"
                }`}
                style={{ fontSize: 10 }}
              >
                {PRESET_LABELS[p]}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-3">
          <p className="text-xs text-muted-foreground/70 uppercase tracking-widest mb-1.5" style={{ fontSize: 10 }}>Cor</p>
          <input
            type="range"
            min={0}
            max={359}
            value={ds.primaryHue}
            onChange={e => update("primaryHue", Number(e.target.value))}
            className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
            style={{ background: `linear-gradient(to right, hsl(0,${ds.primarySat}%,55%), hsl(60,${ds.primarySat}%,55%), hsl(120,${ds.primarySat}%,55%), hsl(180,${ds.primarySat}%,55%), hsl(240,${ds.primarySat}%,55%), hsl(300,${ds.primarySat}%,55%), hsl(360,${ds.primarySat}%,55%))` }}
          />
        </div>

        <div className="mb-3">
          <p className="text-xs text-muted-foreground/70 uppercase tracking-widest mb-1.5" style={{ fontSize: 10 }}>Saturação</p>
          <input
            type="range"
            min={0}
            max={100}
            value={ds.primarySat}
            onChange={e => update("primarySat", Number(e.target.value))}
            className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
            style={{ background: `linear-gradient(to right, hsl(${ds.primaryHue},0%,55%), hsl(${ds.primaryHue},100%,55%))` }}
          />
        </div>

        <div className="mb-3">
          <p className="text-xs text-muted-foreground/70 uppercase tracking-widest mb-1.5" style={{ fontSize: 10 }}>Borda</p>
          <div className="flex gap-1 flex-wrap">
            {[0, 4, 8, 16, 9999].map(r => (
              <button
                key={r}
                onClick={() => update("radius", r)}
                title={r === 9999 ? 'Pill' : `${r}px`}
                style={{
                  width: 22, height: 22,
                  border: `1.5px solid ${ds.radius === r ? 'hsl(var(--primary))' : 'hsl(var(--border))'}`,
                  borderRadius: r === 9999 ? '9999px' : `${r}px`,
                  background: ds.radius === r ? 'hsl(var(--primary) / 0.1)' : 'transparent',
                  cursor: 'pointer',
                  flexShrink: 0,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="px-3 py-2">
        <p className="text-xs text-muted-foreground/70 uppercase tracking-widest mb-1.5" style={{ fontSize: 10 }}>Fonte</p>
        <select
          value={ds.headingFont}
          onChange={e => update("headingFont", e.target.value)}
          className="w-full bg-input border border-border rounded px-1.5 py-1 text-foreground outline-none focus:border-primary"
          style={{ fontSize: 10 }}
        >
          {['Inter', 'Space Grotesk', 'Playfair Display', 'JetBrains Mono', 'Orbitron', 'Cormorant Garamond', 'Outfit', 'DM Sans'].map(f => (
            <option key={f} value={f}>{f}</option>
          ))}
        </select>
      </div>
    </aside>
  );
}
