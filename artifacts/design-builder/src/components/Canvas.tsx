import { useEffect } from "react";
import { DesignSystem } from "@/lib/designSystem";
import { generateShadeScale, hslToHex, getSecondaryHue, getAccentHue } from "@/lib/colorUtils";

interface CanvasProps {
  ds: DesignSystem;
}

function loadGoogleFont(font: string) {
  if (font === "Inter" || font === "Orbitron" || font === "JetBrains Mono") return;
  const id = `gfont-${font.replace(/\s+/g, "-").toLowerCase()}`;
  if (document.getElementById(id)) return;
  const link = document.createElement("link");
  link.id = id;
  link.rel = "stylesheet";
  link.href = `https://fonts.googleapis.com/css2?family=${font.replace(/ /g, "+")}:wght@400;500;600;700&display=swap`;
  document.head.appendChild(link);
}

const SHADE_KEYS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

function ShadeRow({ label, hue, sat }: { label: string; hue: number; sat: number }) {
  const scale = generateShadeScale(hue, sat);
  return (
    <div className="flex items-center gap-2">
      <span className="w-20 text-xs text-muted-foreground font-medium shrink-0">{label}</span>
      <div className="flex flex-1 rounded overflow-hidden">
        {SHADE_KEYS.map(k => (
          <div key={k} className="flex-1 h-10 group relative" style={{ background: scale[k].hex }}>
            <div className="absolute inset-0 flex items-end justify-center opacity-0 group-hover:opacity-100 transition-opacity pb-0.5">
              <span className="text-[9px] font-mono px-0.5" style={{
                color: k < 500 ? "#00000080" : "#ffffff80"
              }}>{k}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function SemanticSwatch({ label, hue, sat, l }: { label: string; hue: number; sat: number; l: number }) {
  const hex = hslToHex(hue, sat, l);
  return (
    <div className="flex flex-col gap-1">
      <div className="h-12 rounded" style={{ background: hex }} />
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="text-xs font-mono text-muted-foreground/70">{hex.toUpperCase()}</span>
    </div>
  );
}

type SectionProps = { children: React.ReactNode; title: string; subtitle?: string };
function Section({ children, title, subtitle }: SectionProps) {
  return (
    <div className="mb-10">
      <div className="mb-4">
        <h2 className="text-sm font-semibold text-foreground uppercase tracking-widest">{title}</h2>
        {subtitle && <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>}
      </div>
      {children}
    </div>
  );
}

export function Canvas({ ds }: CanvasProps) {
  useEffect(() => {
    loadGoogleFont(ds.headingFont);
    loadGoogleFont(ds.bodyFont);
  }, [ds.headingFont, ds.bodyFont]);

  const primaryScale = generateShadeScale(ds.primaryHue, ds.primarySat);
  const secondaryHue = getSecondaryHue(ds.primaryHue);
  const accentHue = getAccentHue(ds.primaryHue);
  const secondaryScale = generateShadeScale(secondaryHue, Math.max(ds.primarySat - 20, 10));
  const accentScale = generateShadeScale(accentHue, ds.primarySat);

  const primaryColor = primaryScale[500].hex;
  const primaryText = "#ffffff";

  const radiusPx = ds.radius === 9999 ? "9999px" : `${ds.radius}px`;

  const baseSize = 16;
  const typeSizes = [
    { label: "Display", mult: Math.pow(ds.typeScale, 5), weight: "700" },
    { label: "H1", mult: Math.pow(ds.typeScale, 4), weight: "700" },
    { label: "H2", mult: Math.pow(ds.typeScale, 3), weight: "600" },
    { label: "H3", mult: Math.pow(ds.typeScale, 2), weight: "600" },
    { label: "H4", mult: ds.typeScale, weight: "500" },
    { label: "Body", mult: 1, weight: "400" },
    { label: "Small", mult: 1 / ds.typeScale, weight: "400" },
    { label: "Caption", mult: 1 / Math.pow(ds.typeScale, 2), weight: "400" },
  ];

  const spacingSteps = [
    { label: "xs", mult: 1 },
    { label: "sm", mult: 2 },
    { label: "md", mult: 4 },
    { label: "lg", mult: 6 },
    { label: "xl", mult: 8 },
    { label: "2xl", mult: 12 },
    { label: "3xl", mult: 16 },
  ];

  return (
    <main className="flex-1 overflow-y-auto scrollbar-thin dot-grid bg-background">
      <div className="max-w-3xl mx-auto px-8 py-8">
        {/* Brand header */}
        <div className="mb-10 pb-6 border-b border-border">
          <h1
            className="text-3xl font-bold mb-1"
            style={{ fontFamily: `'${ds.headingFont}', sans-serif`, color: primaryColor }}
          >
            {ds.brandName || "Brand Name"}
          </h1>
          <p className="text-xs text-muted-foreground uppercase tracking-widest" style={{ letterSpacing: '0.14em' }}>
            Stitch — Web3 Design System Builder
          </p>
        </div>

        {/* COLOR PALETTE */}
        <Section title="Color Palette" subtitle="Full shade scales 50–950">
          <div className="space-y-3">
            <ShadeRow label="Primary" hue={ds.primaryHue} sat={ds.primarySat} />
            <ShadeRow label="Secondary" hue={secondaryHue} sat={Math.max(ds.primarySat - 20, 10)} />
            <ShadeRow label="Accent" hue={accentHue} sat={ds.primarySat} />
          </div>
          <div className="mt-5">
            <p className="text-xs text-muted-foreground uppercase tracking-widest mb-3">Semantic</p>
            <div className="grid grid-cols-5 gap-3">
              <SemanticSwatch label="Background" hue={ds.primaryHue} sat={10} l={8} />
              <SemanticSwatch label="Foreground" hue={ds.primaryHue} sat={5} l={90} />
              <SemanticSwatch label="Success" hue={142} sat={70} l={45} />
              <SemanticSwatch label="Warning" hue={38} sat={92} l={50} />
              <SemanticSwatch label="Error" hue={0} sat={84} l={60} />
            </div>
          </div>
        </Section>

        {/* TYPOGRAPHY */}
        <Section title="Typography Scale" subtitle={`${ds.headingFont} / ${ds.bodyFont} — Ratio ×${ds.typeScale}`}>
          <div className="space-y-4 bg-card border border-border rounded-lg p-5">
            {typeSizes.map(ts => {
              const size = Math.round(baseSize * ts.mult);
              const isHeading = ["Display", "H1", "H2", "H3", "H4"].includes(ts.label);
              return (
                <div key={ts.label} className="flex items-baseline gap-4 group">
                  <div className="w-14 text-right shrink-0">
                    <span className="text-xs text-muted-foreground font-mono">{ts.label}</span>
                    <div className="text-xs text-muted-foreground/50 font-mono">{size}px</div>
                  </div>
                  <div
                    className="text-foreground truncate"
                    style={{
                      fontFamily: isHeading
                        ? `'${ds.headingFont}', sans-serif`
                        : `'${ds.bodyFont}', sans-serif`,
                      fontSize: `${Math.min(size, 60)}px`,
                      fontWeight: ts.weight,
                      lineHeight: 1.2,
                    }}
                  >
                    {ds.brandName || "The quick brown fox"}
                  </div>
                </div>
              );
            })}
          </div>
        </Section>

        {/* SPACING */}
        <Section title="Spacing Scale" subtitle={`Base unit: ${ds.baseSpacing}px`}>
          <div className="space-y-2 bg-card border border-border rounded-lg p-5">
            {spacingSteps.map(({ label, mult }) => {
              const px = ds.baseSpacing * mult;
              return (
                <div key={label} className="flex items-center gap-3">
                  <span className="w-8 text-xs font-mono text-muted-foreground">{label}</span>
                  <span className="w-12 text-xs font-mono text-muted-foreground">{px}px</span>
                  <div
                    className="h-2.5 rounded-sm"
                    style={{
                      width: `${Math.min(px * 2, 400)}px`,
                      background: primaryColor,
                      opacity: 0.7 - mult * 0.04,
                    }}
                  />
                </div>
              );
            })}
          </div>
        </Section>

        {/* RADIUS */}
        <Section title="Border Radius" subtitle={`Current: ${ds.radius === 9999 ? "Pill" : `${ds.radius}px`}`}>
          <div className="flex gap-4 flex-wrap bg-card border border-border rounded-lg p-5">
            {[0, 2, 6, 12, 24, 9999].map(r => (
              <div key={r} className="flex flex-col items-center gap-2">
                <div
                  className="w-16 h-16 border-2 transition-all"
                  style={{
                    borderRadius: r === 9999 ? "9999px" : `${r}px`,
                    borderColor: r === ds.radius ? primaryColor : "hsl(var(--border))",
                    background: r === ds.radius ? `${primaryColor}18` : "transparent",
                  }}
                />
                <span className="text-xs text-muted-foreground font-mono">
                  {r === 9999 ? "∞" : `${r}px`}
                </span>
              </div>
            ))}
          </div>
        </Section>

        {/* COMPONENTS */}
        {ds.components.buttons && (
          <Section title="Buttons" subtitle="All variants and sizes">
            <div className="bg-card border border-border rounded-lg p-5 space-y-4">
              {/* Default size */}
              <div className="flex flex-wrap gap-2">
                <button
                  className="px-4 py-2 text-sm font-medium transition-all"
                  style={{ background: primaryColor, color: primaryText, borderRadius: radiusPx }}
                >
                  Primary
                </button>
                <button
                  className="px-4 py-2 text-sm font-medium border transition-all"
                  style={{
                    borderColor: primaryColor,
                    color: primaryColor,
                    borderRadius: radiusPx,
                    background: "transparent",
                  }}
                >
                  Outline
                </button>
                <button
                  className="px-4 py-2 text-sm font-medium border transition-all"
                  style={{
                    borderColor: "hsl(var(--border))",
                    color: "hsl(var(--foreground))",
                    borderRadius: radiusPx,
                    background: "hsl(var(--secondary))",
                  }}
                >
                  Secondary
                </button>
                <button
                  className="px-4 py-2 text-sm font-medium transition-all"
                  style={{
                    color: "hsl(var(--muted-foreground))",
                    borderRadius: radiusPx,
                    background: "transparent",
                  }}
                >
                  Ghost
                </button>
                <button
                  className="px-4 py-2 text-sm font-medium transition-all"
                  style={{
                    background: "hsl(var(--destructive))",
                    color: "#fff",
                    borderRadius: radiusPx,
                  }}
                >
                  Destructive
                </button>
              </div>
              {/* Sizes */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  className="px-2.5 py-1 text-xs font-medium"
                  style={{ background: primaryColor, color: primaryText, borderRadius: radiusPx }}
                >
                  Small
                </button>
                <button
                  className="px-4 py-2 text-sm font-medium"
                  style={{ background: primaryColor, color: primaryText, borderRadius: radiusPx }}
                >
                  Default
                </button>
                <button
                  className="px-6 py-3 text-base font-medium"
                  style={{ background: primaryColor, color: primaryText, borderRadius: radiusPx }}
                >
                  Large
                </button>
              </div>
            </div>
          </Section>
        )}

        {ds.components.cards && (
          <Section title="Cards">
            <div className="grid grid-cols-2 gap-4">
              <div
                className="border p-5"
                style={{
                  background: "hsl(var(--card))",
                  borderColor: "hsl(var(--border))",
                  borderRadius: radiusPx,
                }}
              >
                <div
                  className="text-xs font-medium uppercase tracking-widest mb-1"
                  style={{ color: primaryColor }}
                >
                  Category
                </div>
                <h3
                  className="text-base font-semibold text-foreground mb-2"
                  style={{ fontFamily: `'${ds.headingFont}', sans-serif` }}
                >
                  Card Title
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  A short description of the card content and its purpose in the design system.
                </p>
                <button
                  className="text-xs font-medium px-3 py-1.5"
                  style={{ background: primaryColor, color: primaryText, borderRadius: radiusPx }}
                >
                  Action
                </button>
              </div>
              <div
                className="border p-5 flex flex-col justify-between"
                style={{
                  background: `${primaryColor}12`,
                  borderColor: primaryColor + "40",
                  borderRadius: radiusPx,
                }}
              >
                <div>
                  <div
                    className="w-8 h-8 mb-3 flex items-center justify-center text-sm font-bold"
                    style={{ background: primaryColor, color: primaryText, borderRadius: radiusPx }}
                  >
                    A
                  </div>
                  <h3
                    className="text-base font-semibold text-foreground mb-2"
                    style={{ fontFamily: `'${ds.headingFont}', sans-serif` }}
                  >
                    Featured Card
                  </h3>
                  <p className="text-sm text-muted-foreground">Highlighted variant with brand accent.</p>
                </div>
                <div className="mt-4 pt-4 border-t" style={{ borderColor: primaryColor + "30" }}>
                  <span className="text-xs text-muted-foreground">Card footer</span>
                </div>
              </div>
            </div>
          </Section>
        )}

        {ds.components.inputs && (
          <Section title="Inputs">
            <div
              className="border p-5 space-y-4"
              style={{
                background: "hsl(var(--card))",
                borderColor: "hsl(var(--border))",
                borderRadius: radiusPx,
              }}
            >
              <div>
                <label className="block text-xs font-medium text-foreground mb-1.5">Label</label>
                <input
                  type="text"
                  placeholder="Placeholder text..."
                  className="w-full text-sm outline-none transition-all px-3 py-2"
                  style={{
                    background: "hsl(var(--input))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: radiusPx,
                    color: "hsl(var(--foreground))",
                  }}
                  readOnly
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-foreground mb-1.5">Select</label>
                <select
                  className="w-full text-sm px-3 py-2 outline-none"
                  style={{
                    background: "hsl(var(--input))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: radiusPx,
                    color: "hsl(var(--foreground))",
                  }}
                >
                  <option>Option A</option>
                  <option>Option B</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-foreground mb-1.5">Textarea</label>
                <textarea
                  placeholder="Type here..."
                  rows={3}
                  className="w-full text-sm px-3 py-2 outline-none resize-none"
                  style={{
                    background: "hsl(var(--input))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: radiusPx,
                    color: "hsl(var(--foreground))",
                  }}
                  readOnly
                />
              </div>
            </div>
          </Section>
        )}

        {ds.components.badges && (
          <Section title="Badges">
            <div
              className="border p-5 flex flex-wrap gap-2"
              style={{
                background: "hsl(var(--card))",
                borderColor: "hsl(var(--border))",
                borderRadius: radiusPx,
              }}
            >
              {[
                { label: "Default", bg: primaryColor, color: primaryText },
                { label: "Secondary", bg: "hsl(var(--secondary))", color: "hsl(var(--secondary-foreground))" },
                { label: "Outline", bg: "transparent", color: "hsl(var(--foreground))", border: "1px solid hsl(var(--border))" },
                { label: "Success", bg: hslToHex(142, 70, 45), color: "#fff" },
                { label: "Warning", bg: hslToHex(38, 92, 50), color: "#fff" },
                { label: "Error", bg: "hsl(var(--destructive))", color: "#fff" },
              ].map(b => (
                <span
                  key={b.label}
                  className="text-xs font-medium px-2.5 py-0.5"
                  style={{
                    background: b.bg,
                    color: b.color,
                    border: b.border,
                    borderRadius: ds.radius === 9999 ? "9999px" : `${Math.min(ds.radius, 4)}px`,
                  }}
                >
                  {b.label}
                </span>
              ))}
            </div>
          </Section>
        )}

        {ds.components.alerts && (
          <Section title="Alerts">
            <div className="space-y-2">
              {[
                { label: "Info", hue: ds.primaryHue, sat: ds.primarySat, icon: "ℹ" },
                { label: "Success", hue: 142, sat: 70, icon: "✓" },
                { label: "Warning", hue: 38, sat: 92, icon: "⚠" },
                { label: "Error", hue: 0, sat: 84, icon: "✕" },
              ].map(a => {
                const bg = hslToHex(a.hue, a.sat, 20);
                const border = hslToHex(a.hue, a.sat, 35);
                const text = hslToHex(a.hue, Math.min(a.sat, 60), 75);
                return (
                  <div
                    key={a.label}
                    className="flex items-start gap-3 px-4 py-3"
                    style={{
                      background: bg,
                      border: `1px solid ${border}`,
                      borderRadius: radiusPx,
                    }}
                  >
                    <span className="text-sm" style={{ color: text }}>{a.icon}</span>
                    <div>
                      <p className="text-sm font-medium" style={{ color: text }}>{a.label}</p>
                      <p className="text-xs mt-0.5" style={{ color: text + "b0" }}>
                        This is an {a.label.toLowerCase()} alert message for your design system.
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Section>
        )}

        {ds.components.typography && (
          <Section title="Typography Showcase">
            <div
              className="border p-6 space-y-4"
              style={{
                background: "hsl(var(--card))",
                borderColor: "hsl(var(--border))",
                borderRadius: radiusPx,
              }}
            >
              {[1, 2, 3, 4, 5, 6].map(level => {
                const size = Math.round(baseSize * Math.pow(ds.typeScale, 6 - level));
                return (
                  <div key={level}>
                    <span
                      className="text-foreground"
                      style={{
                        fontFamily: `'${ds.headingFont}', sans-serif`,
                        fontSize: `${Math.min(size, 52)}px`,
                        fontWeight: level <= 2 ? 700 : level <= 4 ? 600 : 500,
                        lineHeight: 1.2,
                        display: "block",
                      }}
                    >
                      Heading {level}
                    </span>
                  </div>
                );
              })}
              <p className="text-sm text-foreground leading-relaxed" style={{ fontFamily: `'${ds.bodyFont}', sans-serif` }}>
                Body text — The quick brown fox jumps over the lazy dog. Typography is the art of arranging type to make written language legible and appealing.
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed" style={{ fontFamily: `'${ds.bodyFont}', sans-serif` }}>
                Caption — Small text for labels, metadata, and secondary information.
              </p>
            </div>
          </Section>
        )}
      </div>
    </main>
  );
}
