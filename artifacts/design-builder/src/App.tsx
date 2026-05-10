import { useState, useCallback } from "react";
import { Sidebar } from "@/components/Sidebar";
import { Canvas } from "@/components/Canvas";
import { CodePanel } from "@/components/CodePanel";
import { DesignSystem, defaultDesignSystem } from "@/lib/designSystem";
import { presets } from "@/lib/presets";

export default function App() {
  const [ds, setDs] = useState<DesignSystem>(defaultDesignSystem);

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

  return (
    <div className="h-full flex flex-col overflow-hidden bg-background">
      {/* Header */}
      <header className="flex-none h-11 border-b border-border flex items-center px-4 gap-4 bg-sidebar z-10">
        <span className="font-serif text-base font-bold tracking-widest text-primary">2AG</span>
        <div className="w-px h-4 bg-border" />
        <input
          type="text"
          value={ds.brandName}
          onChange={e => update("brandName", e.target.value)}
          className="flex-1 max-w-64 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none border-none focus:ring-0"
          placeholder="Brand name..."
        />
        <div className="ml-auto flex items-center gap-2">
          <span className="text-xs text-muted-foreground uppercase tracking-widest">Design System Builder</span>
        </div>
      </header>

      {/* 3-panel body */}
      <div className="flex-1 flex overflow-hidden">
        <Sidebar ds={ds} update={update} applyPreset={applyPreset} updateComponents={updateComponents} />
        <Canvas ds={ds} />
        <CodePanel ds={ds} />
      </div>
    </div>
  );
}
