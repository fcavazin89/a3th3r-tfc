import { useState } from "react";
import { BLOCK_META, BlockMeta, BlockType } from "@/lib/blocks";

interface BlockLibraryProps {
  onAdd: (type: BlockType) => void;
}

type Category = 'all' | 'navigation' | 'hero' | 'content' | 'web3' | 'footer';

const CATEGORIES: { id: Category; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'navigation', label: 'Nav' },
  { id: 'hero', label: 'Hero' },
  { id: 'content', label: 'Conteúdo' },
  { id: 'web3', label: 'Web3' },
  { id: 'footer', label: 'Footer' },
];

const CATEGORY_COLORS: Record<string, string> = {
  navigation: '#6366f1',
  hero: '#8b5cf6',
  content: '#06b6d4',
  web3: '#f59e0b',
  footer: '#6b7280',
};

export function BlockLibrary({ onAdd }: BlockLibraryProps) {
  const [activeCategory, setActiveCategory] = useState<Category>('all');

  const filtered = activeCategory === 'all'
    ? BLOCK_META
    : BLOCK_META.filter(b => b.category === activeCategory);

  return (
    <aside className="flex flex-col border-r border-border bg-sidebar overflow-hidden" style={{ width: 220, flexShrink: 0 }}>
      <div className="flex-none px-3 pt-3 pb-2 border-b border-border">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">Blocos</p>
        <div className="flex flex-wrap gap-1">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`text-xs px-2 py-1 rounded transition-colors ${
                activeCategory === cat.id
                  ? 'bg-primary/10 text-primary border border-primary/30'
                  : 'text-muted-foreground hover:text-foreground border border-transparent hover:border-border'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin p-2 space-y-1.5">
        {filtered.map(block => (
          <BlockCard key={block.type} block={block} onAdd={onAdd} />
        ))}
      </div>

      <div className="flex-none px-3 py-2 border-t border-border">
        <p className="text-xs text-muted-foreground/60 text-center">Clique para adicionar</p>
      </div>
    </aside>
  );
}

function BlockCard({ block, onAdd }: { block: BlockMeta; onAdd: (type: BlockType) => void }) {
  const color = CATEGORY_COLORS[block.category] ?? '#6b7280';
  return (
    <button
      onClick={() => onAdd(block.type)}
      className="w-full text-left group transition-all rounded overflow-hidden border border-border hover:border-primary/40 bg-card hover:bg-accent/30"
      style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '9px 10px' }}
    >
      <div
        className="flex-none flex items-center justify-center text-sm font-bold rounded"
        style={{ width: 32, height: 32, background: color + '20', color, flexShrink: 0, fontSize: 16 }}
      >
        {block.emoji}
      </div>
      <div className="min-w-0">
        <div className="text-xs font-medium text-foreground truncate">{block.label}</div>
        <div className="text-xs text-muted-foreground/70 truncate leading-tight mt-0.5">{block.description}</div>
      </div>
    </button>
  );
}
