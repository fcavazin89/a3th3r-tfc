import { useState } from "react";
import { DesignSystem } from "@/lib/designSystem";
import { generateShadeScale, hslToHex, getSecondaryHue, getAccentHue } from "@/lib/colorUtils";

interface CodePanelProps {
  ds: DesignSystem;
}

type Tab = "css" | "tailwind" | "json";

function generateCss(ds: DesignSystem): string {
  const primary = generateShadeScale(ds.primaryHue, ds.primarySat);
  const secondary = generateShadeScale(getSecondaryHue(ds.primaryHue), Math.max(ds.primarySat - 20, 10));
  const accent = generateShadeScale(getAccentHue(ds.primaryHue), ds.primarySat);

  const bp = ds.baseSpacing;

  return `:root {
  /* === COLORS === */
  /* Primary */
${Object.entries(primary).map(([k, v]) => `  --color-primary-${k}: ${v.hex};`).join("\n")}

  /* Secondary */
${Object.entries(secondary).map(([k, v]) => `  --color-secondary-${k}: ${v.hex};`).join("\n")}

  /* Accent */
${Object.entries(accent).map(([k, v]) => `  --color-accent-${k}: ${v.hex};`).join("\n")}

  /* Semantic */
  --color-background: ${hslToHex(ds.primaryHue, 10, 8)};
  --color-foreground: ${hslToHex(ds.primaryHue, 5, 90)};
  --color-success: ${hslToHex(142, 70, 45)};
  --color-warning: ${hslToHex(38, 92, 50)};
  --color-error: ${hslToHex(0, 84, 60)};

  /* === TYPOGRAPHY === */
  --font-heading: '${ds.headingFont}', sans-serif;
  --font-body: '${ds.bodyFont}', sans-serif;
  --type-scale: ${ds.typeScale};

  /* === SPACING === */
  --space-xs: ${bp * 1}px;
  --space-sm: ${bp * 2}px;
  --space-md: ${bp * 4}px;
  --space-lg: ${bp * 6}px;
  --space-xl: ${bp * 8}px;
  --space-2xl: ${bp * 12}px;
  --space-3xl: ${bp * 16}px;

  /* === RADIUS === */
  --radius-base: ${ds.radius === 9999 ? "9999px" : `${ds.radius}px`};
  --radius-sm: ${ds.radius === 9999 ? "9999px" : `${Math.max(ds.radius - 2, 0)}px`};
  --radius-lg: ${ds.radius === 9999 ? "9999px" : `${ds.radius + 4}px`};
}`;
}

function generateTailwind(ds: DesignSystem): string {
  const primary = generateShadeScale(ds.primaryHue, ds.primarySat);
  const secondary = generateShadeScale(getSecondaryHue(ds.primaryHue), Math.max(ds.primarySat - 20, 10));
  const accent = generateShadeScale(getAccentHue(ds.primaryHue), ds.primarySat);
  const bp = ds.baseSpacing;

  return `/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
${Object.entries(primary).map(([k, v]) => `          ${k}: '${v.hex}',`).join("\n")}
        },
        secondary: {
${Object.entries(secondary).map(([k, v]) => `          ${k}: '${v.hex}',`).join("\n")}
        },
        accent: {
${Object.entries(accent).map(([k, v]) => `          ${k}: '${v.hex}',`).join("\n")}
        },
      },
      fontFamily: {
        heading: ["'${ds.headingFont}'", 'sans-serif'],
        body: ["'${ds.bodyFont}'", 'sans-serif'],
      },
      spacing: {
        xs: '${bp}px',
        sm: '${bp * 2}px',
        md: '${bp * 4}px',
        lg: '${bp * 6}px',
        xl: '${bp * 8}px',
        '2xl': '${bp * 12}px',
        '3xl': '${bp * 16}px',
      },
      borderRadius: {
        base: '${ds.radius === 9999 ? "9999px" : `${ds.radius}px`}',
        sm: '${ds.radius === 9999 ? "9999px" : `${Math.max(ds.radius - 2, 0)}px`}',
        lg: '${ds.radius === 9999 ? "9999px" : `${ds.radius + 4}px`}',
      },
    },
  },
};`;
}

function generateJson(ds: DesignSystem): string {
  const primary = generateShadeScale(ds.primaryHue, ds.primarySat);
  const secondary = generateShadeScale(getSecondaryHue(ds.primaryHue), Math.max(ds.primarySat - 20, 10));
  const accent = generateShadeScale(getAccentHue(ds.primaryHue), ds.primarySat);
  const bp = ds.baseSpacing;

  const tokens = {
    brand: { name: ds.brandName },
    color: {
      primary: Object.fromEntries(Object.entries(primary).map(([k, v]) => [k, { value: v.hex }])),
      secondary: Object.fromEntries(Object.entries(secondary).map(([k, v]) => [k, { value: v.hex }])),
      accent: Object.fromEntries(Object.entries(accent).map(([k, v]) => [k, { value: v.hex }])),
      semantic: {
        background: { value: hslToHex(ds.primaryHue, 10, 8) },
        foreground: { value: hslToHex(ds.primaryHue, 5, 90) },
        success: { value: hslToHex(142, 70, 45) },
        warning: { value: hslToHex(38, 92, 50) },
        error: { value: hslToHex(0, 84, 60) },
      },
    },
    typography: {
      fontHeading: { value: ds.headingFont },
      fontBody: { value: ds.bodyFont },
      typeScale: { value: ds.typeScale },
    },
    spacing: {
      xs: { value: `${bp}px` },
      sm: { value: `${bp * 2}px` },
      md: { value: `${bp * 4}px` },
      lg: { value: `${bp * 6}px` },
      xl: { value: `${bp * 8}px` },
      "2xl": { value: `${bp * 12}px` },
      "3xl": { value: `${bp * 16}px` },
    },
    borderRadius: {
      base: { value: ds.radius === 9999 ? "9999px" : `${ds.radius}px` },
      sm: { value: ds.radius === 9999 ? "9999px" : `${Math.max(ds.radius - 2, 0)}px` },
      lg: { value: ds.radius === 9999 ? "9999px" : `${ds.radius + 4}px` },
    },
  };

  return JSON.stringify(tokens, null, 2);
}

export function CodePanel({ ds }: CodePanelProps) {
  const [tab, setTab] = useState<Tab>("css");
  const [copied, setCopied] = useState(false);

  const code =
    tab === "css" ? generateCss(ds) :
    tab === "tailwind" ? generateTailwind(ds) :
    generateJson(ds);

  const handleCopy = () => {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <aside className="w-80 flex-none flex flex-col border-l border-border bg-sidebar overflow-hidden">
      {/* Tab bar */}
      <div className="flex-none flex border-b border-border">
        {(["css", "tailwind", "json"] as Tab[]).map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 py-2.5 text-xs font-medium uppercase tracking-widest transition-colors ${
              tab === t
                ? "text-primary border-b-2 border-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {t === "css" ? "CSS" : t === "tailwind" ? "Tailwind" : "JSON"}
          </button>
        ))}
      </div>

      {/* Copy button */}
      <div className="flex-none flex items-center justify-between px-3 py-2 border-b border-border">
        <span className="text-xs text-muted-foreground">
          {tab === "css" ? "CSS Custom Properties" : tab === "tailwind" ? "Tailwind Config" : "Design Tokens"}
        </span>
        <button
          onClick={handleCopy}
          className={`text-xs font-medium px-2 py-1 rounded transition-all ${
            copied
              ? "text-green-400 bg-green-400/10"
              : "text-muted-foreground hover:text-foreground hover:bg-accent"
          }`}
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>

      {/* Code output */}
      <div className="flex-1 overflow-y-auto scrollbar-thin">
        <pre className="text-xs font-mono text-muted-foreground p-3 whitespace-pre leading-relaxed">
          {code}
        </pre>
      </div>
    </aside>
  );
}
