import { useState } from "react";
import { DesignSystem } from "@/lib/designSystem";
import { presets, googleFontsPairs } from "@/lib/presets";
import { hslToHex } from "@/lib/colorUtils";

interface SidebarProps {
  ds: DesignSystem;
  update: <K extends keyof DesignSystem>(key: K, value: DesignSystem[K]) => void;
  applyPreset: (preset: DesignSystem["preset"]) => void;
  updateComponents: (key: keyof DesignSystem["components"], value: boolean) => void;
}

const PRESET_LABELS: Record<DesignSystem["preset"], string> = {
  minimal: "Minimal",
  bold: "Bold",
  elegant: "Elegant",
  technical: "Technical",
  futuristic: "Futuristic",
  artistic: "Artistic",
};

const TYPE_SCALES = [
  { label: "Minor Third", value: 1.2 },
  { label: "Major Third", value: 1.25 },
  { label: "Perfect Fourth", value: 1.333 },
  { label: "Golden Ratio", value: 1.618 },
];

const RADIUS_PRESETS = [
  { label: "None", value: 0 },
  { label: "Subtle", value: 2 },
  { label: "Default", value: 6 },
  { label: "Rounded", value: 12 },
  { label: "Pill", value: 9999 },
];

const SPACING_BASES = [4, 8];

type Section = "brand" | "colors" | "typography" | "spacing" | "radius" | "components";

function SectionHeader({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left px-3 py-2 text-xs font-medium uppercase tracking-widest transition-colors ${
        active
          ? "text-primary bg-accent"
          : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
      }`}
    >
      {label}
    </button>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return (
    <label className="block text-xs font-medium uppercase tracking-widest text-muted-foreground mb-1.5">
      {children}
    </label>
  );
}

export function Sidebar({ ds, update, applyPreset, updateComponents }: SidebarProps) {
  const [open, setOpen] = useState<Section>("brand");

  const toggle = (s: Section) => setOpen(prev => (prev === s ? "brand" : s));

  const primaryHex = hslToHex(ds.primaryHue, ds.primarySat, 55);

  const allFonts = [...new Set(googleFontsPairs.flatMap(p => [p.heading, p.body]))];

  return (
    <aside className="w-64 flex-none flex flex-col border-r border-border bg-sidebar overflow-hidden">
      <div className="flex-1 overflow-y-auto scrollbar-thin">
        {/* BRAND */}
        <SectionHeader label="Brand" active={open === "brand"} onClick={() => toggle("brand")} />
        {open === "brand" && (
          <div className="px-3 pb-4 pt-2 space-y-4 border-b border-border">
            <div>
              <Label>Preset</Label>
              <div className="grid grid-cols-2 gap-1.5">
                {(Object.keys(PRESET_LABELS) as DesignSystem["preset"][]).map(p => (
                  <button
                    key={p}
                    onClick={() => applyPreset(p)}
                    className={`px-2 py-1.5 text-xs rounded border transition-colors ${
                      ds.preset === p
                        ? "border-primary text-primary bg-primary/10"
                        : "border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                    }`}
                  >
                    {PRESET_LABELS[p]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* COLORS */}
        <SectionHeader label="Colors" active={open === "colors"} onClick={() => toggle("colors")} />
        {open === "colors" && (
          <div className="px-3 pb-4 pt-2 space-y-4 border-b border-border">
            <div>
              <Label>Primary Color</Label>
              <div className="flex items-center gap-2">
                <div className="relative w-8 h-8 rounded overflow-hidden border border-border cursor-pointer flex-none">
                  <input
                    type="color"
                    value={primaryHex}
                    onChange={e => {
                      const hex = e.target.value;
                      const r = parseInt(hex.slice(1, 3), 16) / 255;
                      const g = parseInt(hex.slice(3, 5), 16) / 255;
                      const b = parseInt(hex.slice(5, 7), 16) / 255;
                      const max = Math.max(r, g, b), min = Math.min(r, g, b);
                      let h = 0, s = 0;
                      const l = (max + min) / 2;
                      if (max !== min) {
                        const d = max - min;
                        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
                        switch (max) {
                          case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
                          case g: h = ((b - r) / d + 2) / 6; break;
                          case b: h = ((r - g) / d + 4) / 6; break;
                        }
                      }
                      update("primaryHue", Math.round(h * 360));
                      update("primarySat", Math.round(s * 100));
                    }}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <div className="w-full h-full" style={{ background: primaryHex }} />
                </div>
                <div className="flex-1 text-xs text-muted-foreground font-mono">{primaryHex.toUpperCase()}</div>
              </div>
            </div>
            <div>
              <Label>Hue</Label>
              <input
                type="range"
                min={0}
                max={359}
                value={ds.primaryHue}
                onChange={e => update("primaryHue", Number(e.target.value))}
                className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, hsl(0,${ds.primarySat}%,55%), hsl(60,${ds.primarySat}%,55%), hsl(120,${ds.primarySat}%,55%), hsl(180,${ds.primarySat}%,55%), hsl(240,${ds.primarySat}%,55%), hsl(300,${ds.primarySat}%,55%), hsl(360,${ds.primarySat}%,55%))`
                }}
              />
              <div className="text-xs text-muted-foreground mt-1">{ds.primaryHue}°</div>
            </div>
            <div>
              <Label>Saturation</Label>
              <input
                type="range"
                min={0}
                max={100}
                value={ds.primarySat}
                onChange={e => update("primarySat", Number(e.target.value))}
                className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, hsl(${ds.primaryHue},0%,55%), hsl(${ds.primaryHue},100%,55%))`
                }}
              />
              <div className="text-xs text-muted-foreground mt-1">{ds.primarySat}%</div>
            </div>
          </div>
        )}

        {/* TYPOGRAPHY */}
        <SectionHeader label="Typography" active={open === "typography"} onClick={() => toggle("typography")} />
        {open === "typography" && (
          <div className="px-3 pb-4 pt-2 space-y-4 border-b border-border">
            <div>
              <Label>Heading Font</Label>
              <select
                value={ds.headingFont}
                onChange={e => update("headingFont", e.target.value)}
                className="w-full bg-input border border-border rounded px-2 py-1.5 text-xs text-foreground outline-none focus:border-primary"
              >
                {allFonts.map(f => <option key={f} value={f}>{f}</option>)}
              </select>
            </div>
            <div>
              <Label>Body Font</Label>
              <select
                value={ds.bodyFont}
                onChange={e => update("bodyFont", e.target.value)}
                className="w-full bg-input border border-border rounded px-2 py-1.5 text-xs text-foreground outline-none focus:border-primary"
              >
                {allFonts.map(f => <option key={f} value={f}>{f}</option>)}
              </select>
            </div>
            <div>
              <Label>Type Scale</Label>
              <div className="space-y-1">
                {TYPE_SCALES.map(ts => (
                  <button
                    key={ts.value}
                    onClick={() => update("typeScale", ts.value)}
                    className={`w-full text-left px-2 py-1.5 text-xs rounded border transition-colors ${
                      ds.typeScale === ts.value
                        ? "border-primary text-primary bg-primary/10"
                        : "border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                    }`}
                  >
                    {ts.label} <span className="text-muted-foreground">({ts.value})</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SPACING */}
        <SectionHeader label="Spacing" active={open === "spacing"} onClick={() => toggle("spacing")} />
        {open === "spacing" && (
          <div className="px-3 pb-4 pt-2 space-y-4 border-b border-border">
            <div>
              <Label>Base Unit</Label>
              <div className="flex gap-2">
                {SPACING_BASES.map(b => (
                  <button
                    key={b}
                    onClick={() => update("baseSpacing", b)}
                    className={`flex-1 py-1.5 text-xs rounded border transition-colors ${
                      ds.baseSpacing === b
                        ? "border-primary text-primary bg-primary/10"
                        : "border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                    }`}
                  >
                    {b}px
                  </button>
                ))}
              </div>
            </div>
            <div>
              <Label>Scale Preview</Label>
              <div className="space-y-1.5">
                {[
                  { label: "xs", mult: 1 },
                  { label: "sm", mult: 2 },
                  { label: "md", mult: 4 },
                  { label: "lg", mult: 6 },
                  { label: "xl", mult: 8 },
                  { label: "2xl", mult: 12 },
                  { label: "3xl", mult: 16 },
                ].map(({ label, mult }) => (
                  <div key={label} className="flex items-center gap-2 text-xs">
                    <span className="w-6 text-muted-foreground font-mono">{label}</span>
                    <span className="w-10 text-muted-foreground font-mono">{ds.baseSpacing * mult}px</span>
                    <div
                      className="h-1.5 bg-primary/50 rounded-full"
                      style={{ width: `${Math.min(ds.baseSpacing * mult * 0.8, 100)}px` }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* RADIUS */}
        <SectionHeader label="Radius" active={open === "radius"} onClick={() => toggle("radius")} />
        {open === "radius" && (
          <div className="px-3 pb-4 pt-2 space-y-4 border-b border-border">
            <div>
              <Label>Border Radius</Label>
              <div className="space-y-1.5">
                {RADIUS_PRESETS.map(r => (
                  <button
                    key={r.value}
                    onClick={() => update("radius", r.value)}
                    className={`w-full flex items-center gap-3 px-2 py-1.5 text-xs rounded border transition-colors ${
                      ds.radius === r.value
                        ? "border-primary text-primary bg-primary/10"
                        : "border-border text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                    }`}
                  >
                    <div
                      className="w-5 h-5 border border-current flex-none"
                      style={{ borderRadius: r.value === 9999 ? "9999px" : `${r.value}px` }}
                    />
                    <span>{r.label}</span>
                    <span className="ml-auto font-mono text-muted-foreground">
                      {r.value === 9999 ? "∞" : `${r.value}px`}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* COMPONENTS */}
        <SectionHeader label="Components" active={open === "components"} onClick={() => toggle("components")} />
        {open === "components" && (
          <div className="px-3 pb-4 pt-2 space-y-2 border-b border-border">
            <Label>Include in Preview</Label>
            {(Object.keys(ds.components) as (keyof DesignSystem["components"])[]).map(key => (
              <label key={key} className="flex items-center gap-2 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={ds.components[key]}
                  onChange={e => updateComponents(key, e.target.checked)}
                  className="w-3.5 h-3.5 rounded border-border bg-input accent-primary"
                />
                <span className="text-xs capitalize text-muted-foreground group-hover:text-foreground transition-colors">
                  {key}
                </span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex-none px-3 py-2 border-t border-border">
        <p className="text-xs text-muted-foreground" style={{ fontFamily: "'Orbitron', sans-serif", fontSize: 10, letterSpacing: '0.06em' }}>A3TH3R · DSI</p>
      </div>
    </aside>
  );
}
