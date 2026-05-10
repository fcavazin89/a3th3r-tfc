import { useState } from "react";
import { PageBlock, BlockType } from "@/lib/blocks";
import { DesignSystem } from "@/lib/designSystem";

interface BlockPropertiesPanelProps {
  block: PageBlock | null;
  ds: DesignSystem;
  onChange: (id: string, key: string, value: unknown) => void;
  onDelete: (id: string) => void;
  onMoveUp: (id: string) => void;
  onMoveDown: (id: string) => void;
  onExport: () => void;
}

const FIELD_CONFIGS: Partial<Record<BlockType, { key: string; label: string; type: 'text' | 'textarea' | 'toggle' }[]>> = {
  nav: [
    { key: 'logo', label: 'Logo / Nome', type: 'text' },
    { key: 'links', label: 'Links (separados por vírgula)', type: 'text' },
    { key: 'cta', label: 'Botão CTA', type: 'text' },
    { key: 'hasWallet', label: 'Botão Connect Wallet', type: 'toggle' },
  ],
  'hero-center': [
    { key: 'badge', label: 'Badge (opcional)', type: 'text' },
    { key: 'headline', label: 'Headline (nova linha = nova linha)', type: 'textarea' },
    { key: 'subline', label: 'Subtítulo', type: 'textarea' },
    { key: 'cta1', label: 'Botão Principal', type: 'text' },
    { key: 'cta2', label: 'Botão Secundário', type: 'text' },
  ],
  'web3-hero': [
    { key: 'badge', label: 'Badge', type: 'text' },
    { key: 'headline', label: 'Headline', type: 'textarea' },
    { key: 'subline', label: 'Subtítulo', type: 'textarea' },
    { key: 'cta1', label: 'Botão Principal', type: 'text' },
    { key: 'cta2', label: 'Botão Secundário', type: 'text' },
    { key: 'stat1Value', label: 'Stat 1 — Valor', type: 'text' },
    { key: 'stat1Label', label: 'Stat 1 — Label', type: 'text' },
    { key: 'stat2Value', label: 'Stat 2 — Valor', type: 'text' },
    { key: 'stat2Label', label: 'Stat 2 — Label', type: 'text' },
    { key: 'stat3Value', label: 'Stat 3 — Valor', type: 'text' },
    { key: 'stat3Label', label: 'Stat 3 — Label', type: 'text' },
  ],
  'features-grid': [
    { key: 'headline', label: 'Headline', type: 'text' },
    { key: 'subline', label: 'Subtítulo', type: 'textarea' },
    { key: 'items', label: 'Items (JSON)', type: 'textarea' },
  ],
  'stats-row': [
    { key: 'items', label: 'Stats (JSON)', type: 'textarea' },
  ],
  tokenomics: [
    { key: 'headline', label: 'Título', type: 'text' },
    { key: 'symbol', label: 'Símbolo do Token', type: 'text' },
    { key: 'totalSupply', label: 'Supply Total', type: 'text' },
    { key: 'items', label: 'Distribuição (JSON)', type: 'textarea' },
  ],
  roadmap: [
    { key: 'headline', label: 'Título', type: 'text' },
    { key: 'phases', label: 'Fases (JSON)', type: 'textarea' },
  ],
  'cta-banner': [
    { key: 'headline', label: 'Headline', type: 'text' },
    { key: 'subline', label: 'Subtítulo', type: 'textarea' },
    { key: 'cta1', label: 'Botão Principal', type: 'text' },
    { key: 'cta2', label: 'Botão Secundário', type: 'text' },
  ],
  faq: [
    { key: 'headline', label: 'Título', type: 'text' },
    { key: 'items', label: 'Perguntas (JSON)', type: 'textarea' },
  ],
  pricing: [
    { key: 'headline', label: 'Título', type: 'text' },
    { key: 'plans', label: 'Planos (JSON)', type: 'textarea' },
  ],
  'nft-showcase': [
    { key: 'headline', label: 'Título', type: 'text' },
    { key: 'subline', label: 'Subtítulo', type: 'text' },
    { key: 'items', label: 'NFTs (JSON)', type: 'textarea' },
  ],
  footer: [
    { key: 'logo', label: 'Logo / Nome', type: 'text' },
    { key: 'col1Title', label: 'Coluna 1 — Título', type: 'text' },
    { key: 'col1Links', label: 'Coluna 1 — Links', type: 'text' },
    { key: 'col2Title', label: 'Coluna 2 — Título', type: 'text' },
    { key: 'col2Links', label: 'Coluna 2 — Links', type: 'text' },
    { key: 'col3Title', label: 'Coluna 3 — Título', type: 'text' },
    { key: 'col3Links', label: 'Coluna 3 — Links', type: 'text' },
    { key: 'social', label: 'Redes Sociais', type: 'text' },
    { key: 'copyright', label: 'Copyright', type: 'text' },
  ],
};

export function BlockPropertiesPanel({ block, ds: _ds, onChange, onDelete, onMoveUp, onMoveDown, onExport }: BlockPropertiesPanelProps) {
  const [copied, setCopied] = useState(false);

  if (!block) {
    return (
      <aside className="flex flex-col border-l border-border bg-sidebar overflow-hidden" style={{ width: 256, flexShrink: 0 }}>
        <div className="flex-none px-3 py-3 border-b border-border">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Propriedades</p>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center p-4 text-center">
          <div className="text-2xl mb-3 opacity-30">◈</div>
          <p className="text-xs text-muted-foreground">Selecione um bloco no canvas para editar suas propriedades</p>
        </div>
        <div className="flex-none p-3 border-t border-border">
          <button
            onClick={onExport}
            className="w-full py-2 text-xs font-semibold uppercase tracking-widest bg-primary text-white rounded transition-opacity hover:opacity-90"
          >
            Exportar React
          </button>
        </div>
      </aside>
    );
  }

  const fields = FIELD_CONFIGS[block.type] ?? [];

  const handleCopy = async () => {
    onExport();
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <aside className="flex flex-col border-l border-border bg-sidebar overflow-hidden" style={{ width: 256, flexShrink: 0 }}>
      <div className="flex-none px-3 py-2.5 border-b border-border">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">Propriedades</p>
        <div className="flex gap-1.5">
          <button onClick={() => onMoveUp(block.id)} title="Mover para cima" className="flex-1 py-1.5 text-xs border border-border rounded hover:border-primary/40 hover:text-primary text-muted-foreground transition-colors">↑</button>
          <button onClick={() => onMoveDown(block.id)} title="Mover para baixo" className="flex-1 py-1.5 text-xs border border-border rounded hover:border-primary/40 hover:text-primary text-muted-foreground transition-colors">↓</button>
          <button onClick={() => onDelete(block.id)} title="Deletar bloco" className="flex-1 py-1.5 text-xs border border-border rounded hover:border-red-500/50 hover:text-red-400 text-muted-foreground transition-colors">✕</button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin p-3 space-y-3">
        {fields.map(field => {
          const val = block.data[field.key];
          if (field.type === 'toggle') {
            return (
              <label key={field.key} className="flex items-center gap-2.5 cursor-pointer group">
                <div
                  onClick={() => onChange(block.id, field.key, !val)}
                  className="relative transition-colors cursor-pointer"
                  style={{ width: 32, height: 18, borderRadius: 9999, background: val ? 'hsl(var(--primary))' : 'hsl(var(--border))', flexShrink: 0 }}
                >
                  <div style={{ position: 'absolute', top: 2, left: val ? 16 : 2, width: 14, height: 14, borderRadius: '50%', background: '#fff', transition: 'left .15s' }} />
                </div>
                <span className="text-xs text-muted-foreground group-hover:text-foreground transition-colors">{field.label}</span>
              </label>
            );
          }
          return (
            <div key={field.key}>
              <label className="block text-xs font-medium text-muted-foreground mb-1 uppercase tracking-widest">{field.label}</label>
              {field.type === 'textarea' ? (
                <textarea
                  value={typeof val === 'string' ? val : JSON.stringify(val, null, 2)}
                  onChange={e => onChange(block.id, field.key, e.target.value)}
                  rows={field.key.includes('JSON') || ['items', 'phases', 'plans'].includes(field.key) ? 6 : 3}
                  className="w-full bg-input border border-border rounded px-2 py-1.5 text-xs text-foreground outline-none focus:border-primary resize-none font-mono leading-relaxed"
                />
              ) : (
                <input
                  type="text"
                  value={typeof val === 'string' ? val : String(val ?? '')}
                  onChange={e => onChange(block.id, field.key, e.target.value)}
                  className="w-full bg-input border border-border rounded px-2 py-1.5 text-xs text-foreground outline-none focus:border-primary"
                />
              )}
            </div>
          );
        })}
      </div>

      <div className="flex-none p-3 border-t border-border space-y-2">
        <button
          onClick={handleCopy}
          className="w-full py-2 text-xs font-semibold uppercase tracking-widest bg-primary text-white rounded transition-opacity hover:opacity-90"
        >
          {copied ? '✓ Copiado!' : 'Exportar React'}
        </button>
      </div>
    </aside>
  );
}
