import { DesignSystem } from "@/lib/designSystem";
import { PageBlock, parseJson } from "@/lib/blocks";
import { generateShadeScale, hslToHex, getAccentHue } from "@/lib/colorUtils";

interface BlockProps {
  block: PageBlock;
  ds: DesignSystem;
}

function useTokens(ds: DesignSystem) {
  const p = generateShadeScale(ds.primaryHue, ds.primarySat);
  const accentHue = getAccentHue(ds.primaryHue);
  const a = generateShadeScale(accentHue, ds.primarySat);
  const primary = p[500].hex;
  const primary400 = p[400].hex;
  const primary700 = p[700].hex;
  const accent = a[500].hex;
  const pageBg = hslToHex(ds.primaryHue, 15, 7);
  const surfaceBg = hslToHex(ds.primaryHue, 12, 10);
  const cardBg = hslToHex(ds.primaryHue, 10, 13);
  const border = hslToHex(ds.primaryHue, 15, 22);
  const textPrimary = '#f0f0f5';
  const textMuted = '#8888a8';
  const rad = ds.radius === 9999 ? '9999px' : `${ds.radius}px`;
  const radLg = ds.radius === 9999 ? '9999px' : `${Math.max(ds.radius, 2) * 2}px`;
  const hFont = `'${ds.headingFont}', sans-serif`;
  const bFont = `'${ds.bodyFont}', sans-serif`;
  return { primary, primary400, primary700, accent, pageBg, surfaceBg, cardBg, border, textPrimary, textMuted, rad, radLg, hFont, bFont, p };
}

export function NavBlock({ block, ds }: BlockProps) {
  const t = useTokens(ds);
  const d = block.data;
  const links = String(d.logo ?? 'BRAND');
  const navLinks = String(d.links ?? '').split(',').map(s => s.trim()).filter(Boolean);
  return (
    <nav style={{ background: t.pageBg + 'ee', borderBottom: `1px solid ${t.border}`, backdropFilter: 'blur(12px)', padding: '0 40px', display: 'flex', alignItems: 'center', height: 64, gap: 32, position: 'sticky', top: 0, zIndex: 50 }}>
      <span style={{ fontFamily: t.hFont, fontWeight: 800, fontSize: 20, color: t.primary, letterSpacing: '-0.02em' }}>{links}</span>
      <div style={{ flex: 1, display: 'flex', gap: 28, justifyContent: 'center' }}>
        {navLinks.map((link, i) => (
          <span key={i} style={{ fontFamily: t.bFont, fontSize: 14, color: t.textMuted, cursor: 'pointer', transition: 'color .15s' }}>{link}</span>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        {d.hasWallet && (
          <span style={{ fontFamily: t.bFont, fontSize: 13, color: t.primary, border: `1px solid ${t.primary}50`, borderRadius: t.rad, padding: '6px 14px', cursor: 'pointer' }}>
            Connect Wallet
          </span>
        )}
        {d.cta && (
          <span style={{ fontFamily: t.bFont, fontSize: 13, fontWeight: 600, background: t.primary, color: '#fff', borderRadius: t.rad, padding: '7px 16px', cursor: 'pointer' }}>
            {String(d.cta)}
          </span>
        )}
      </div>
    </nav>
  );
}

export function HeroCenterBlock({ block, ds }: BlockProps) {
  const t = useTokens(ds);
  const d = block.data;
  const headlineLines = String(d.headline ?? '').split('\n');
  return (
    <section style={{ background: t.pageBg, padding: '100px 40px 80px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -60%)', width: 600, height: 600, background: `radial-gradient(circle, ${t.primary}18 0%, transparent 70%)`, pointerEvents: 'none' }} />
      {d.badge && (
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, border: `1px solid ${t.primary}50`, borderRadius: '9999px', padding: '4px 14px', marginBottom: 24, fontFamily: t.bFont, fontSize: 12, color: t.primary, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: t.primary, display: 'inline-block' }} />
          {String(d.badge)}
        </div>
      )}
      <h1 style={{ fontFamily: t.hFont, fontWeight: 800, fontSize: 'clamp(36px, 5vw, 64px)', lineHeight: 1.1, color: t.textPrimary, marginBottom: 20, letterSpacing: '-0.03em', position: 'relative' }}>
        {headlineLines.map((line, i) => (
          <span key={i} style={{ display: 'block', ...(i === headlineLines.length - 1 && headlineLines.length > 1 ? { background: `linear-gradient(135deg, ${t.primary}, ${t.accent})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' } : {}) }}>{line}</span>
        ))}
      </h1>
      <p style={{ fontFamily: t.bFont, fontSize: 18, color: t.textMuted, maxWidth: 580, margin: '0 auto 40px', lineHeight: 1.7 }}>
        {String(d.subline ?? '')}
      </p>
      <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
        {d.cta1 && (
          <span style={{ fontFamily: t.bFont, fontWeight: 600, fontSize: 15, background: t.primary, color: '#fff', borderRadius: t.rad, padding: '13px 28px', cursor: 'pointer', boxShadow: `0 0 32px ${t.primary}40` }}>
            {String(d.cta1)}
          </span>
        )}
        {d.cta2 && (
          <span style={{ fontFamily: t.bFont, fontWeight: 500, fontSize: 15, background: 'transparent', color: t.textPrimary, border: `1px solid ${t.border}`, borderRadius: t.rad, padding: '12px 28px', cursor: 'pointer' }}>
            {String(d.cta2)}
          </span>
        )}
      </div>
    </section>
  );
}

export function Web3HeroBlock({ block, ds }: BlockProps) {
  const t = useTokens(ds);
  const d = block.data;
  const headlineLines = String(d.headline ?? '').split('\n');
  return (
    <section style={{ background: t.pageBg, padding: '90px 40px 70px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 0%, ${t.primary}20 0%, transparent 60%)`, pointerEvents: 'none' }} />
      {d.badge && (
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: `${t.primary}15`, border: `1px solid ${t.primary}40`, borderRadius: '9999px', padding: '5px 16px', marginBottom: 28, fontFamily: t.bFont, fontSize: 11, color: t.primary400, letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 700 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: t.primary, animation: 'pulse 2s infinite', display: 'inline-block', boxShadow: `0 0 8px ${t.primary}` }} />
          {String(d.badge)}
        </div>
      )}
      <h1 style={{ fontFamily: t.hFont, fontWeight: 900, fontSize: 'clamp(40px, 5.5vw, 72px)', lineHeight: 1.08, marginBottom: 22, letterSpacing: '-0.04em', position: 'relative' }}>
        {headlineLines.map((line, i) => (
          <span key={i} style={{ display: 'block', background: i === headlineLines.length - 1 ? `linear-gradient(90deg, ${t.primary}, ${t.accent}, ${t.primary400})` : 'none', WebkitBackgroundClip: i === headlineLines.length - 1 ? 'text' : 'unset', WebkitTextFillColor: i === headlineLines.length - 1 ? 'transparent' : t.textPrimary, color: t.textPrimary }}>
            {line}
          </span>
        ))}
      </h1>
      <p style={{ fontFamily: t.bFont, fontSize: 18, color: t.textMuted, maxWidth: 560, margin: '0 auto 40px', lineHeight: 1.75 }}>
        {String(d.subline ?? '')}
      </p>
      <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 64 }}>
        {d.cta1 && (
          <span style={{ fontFamily: t.bFont, fontWeight: 700, fontSize: 15, background: `linear-gradient(135deg, ${t.primary}, ${t.primary700})`, color: '#fff', borderRadius: t.rad, padding: '14px 32px', cursor: 'pointer', boxShadow: `0 0 40px ${t.primary}50`, letterSpacing: '-0.01em' }}>
            {String(d.cta1)}
          </span>
        )}
        {d.cta2 && (
          <span style={{ fontFamily: t.bFont, fontWeight: 500, fontSize: 15, background: 'transparent', color: t.textPrimary, border: `1px solid ${t.border}`, borderRadius: t.rad, padding: '13px 28px', cursor: 'pointer' }}>
            {String(d.cta2)} →
          </span>
        )}
      </div>
      {(d.stat1Value || d.stat2Value || d.stat3Value) && (
        <div style={{ display: 'flex', justifyContent: 'center', gap: 0, maxWidth: 640, margin: '0 auto', border: `1px solid ${t.border}`, borderRadius: t.radLg, overflow: 'hidden', background: t.surfaceBg }}>
          {[{ v: d.stat1Value, l: d.stat1Label }, { v: d.stat2Value, l: d.stat2Label }, { v: d.stat3Value, l: d.stat3Label }].map((s, i) => (
            <div key={i} style={{ flex: 1, padding: '20px 24px', borderLeft: i > 0 ? `1px solid ${t.border}` : 'none', textAlign: 'center' }}>
              <div style={{ fontFamily: t.hFont, fontWeight: 800, fontSize: 26, color: t.textPrimary, letterSpacing: '-0.02em' }}>{String(s.v ?? '')}</div>
              <div style={{ fontFamily: t.bFont, fontSize: 12, color: t.textMuted, marginTop: 4, letterSpacing: '0.02em' }}>{String(s.l ?? '')}</div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export function FeaturesGridBlock({ block, ds }: BlockProps) {
  const t = useTokens(ds);
  const d = block.data;
  type FeatItem = { icon: string; title: string; description: string };
  const items = parseJson<FeatItem[]>(d.items, []);
  const cols = Number(d.cols ?? 3);
  return (
    <section style={{ background: t.surfaceBg, padding: '80px 40px' }}>
      <div style={{ maxWidth: 960, margin: '0 auto' }}>
        {d.headline && (
          <div style={{ textAlign: 'center', marginBottom: 56 }}>
            <h2 style={{ fontFamily: t.hFont, fontWeight: 800, fontSize: 42, color: t.textPrimary, marginBottom: 14, letterSpacing: '-0.03em' }}>{String(d.headline)}</h2>
            {d.subline && <p style={{ fontFamily: t.bFont, fontSize: 17, color: t.textMuted, maxWidth: 520, margin: '0 auto', lineHeight: 1.7 }}>{String(d.subline)}</p>}
          </div>
        )}
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 20 }}>
          {items.map((item, i) => (
            <div key={i} style={{ background: t.cardBg, border: `1px solid ${t.border}`, borderRadius: t.radLg, padding: '28px 24px', transition: 'border-color .2s' }}>
              <div style={{ fontSize: 28, marginBottom: 14 }}>{item.icon}</div>
              <h3 style={{ fontFamily: t.hFont, fontWeight: 700, fontSize: 17, color: t.textPrimary, marginBottom: 8 }}>{item.title}</h3>
              <p style={{ fontFamily: t.bFont, fontSize: 14, color: t.textMuted, lineHeight: 1.65 }}>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function StatsRowBlock({ block, ds }: BlockProps) {
  const t = useTokens(ds);
  const d = block.data;
  type StatItem = { value: string; label: string };
  const items = parseJson<StatItem[]>(d.items, []);
  return (
    <section style={{ background: t.pageBg, padding: '60px 40px', borderTop: `1px solid ${t.border}`, borderBottom: `1px solid ${t.border}` }}>
      <div style={{ maxWidth: 900, margin: '0 auto', display: 'grid', gridTemplateColumns: `repeat(${items.length}, 1fr)`, gap: 0 }}>
        {items.map((item, i) => (
          <div key={i} style={{ textAlign: 'center', padding: '20px 24px', borderLeft: i > 0 ? `1px solid ${t.border}` : 'none' }}>
            <div style={{ fontFamily: t.hFont, fontWeight: 900, fontSize: 44, color: t.textPrimary, letterSpacing: '-0.04em', lineHeight: 1 }}>{item.value}</div>
            <div style={{ fontFamily: t.bFont, fontSize: 13, color: t.textMuted, marginTop: 8, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{item.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function TokenomicsBlock({ block, ds }: BlockProps) {
  const t = useTokens(ds);
  const d = block.data;
  type TokenItem = { label: string; percentage: number };
  const items = parseJson<TokenItem[]>(d.items, []);
  const colors = [t.primary, t.accent, t.primary400, t.primary700, hslToHex(getAccentHue(ds.primaryHue) + 60, ds.primarySat, 55)];
  let cumulativeAngle = -90;
  const r = 90;
  const cx = 120, cy = 120;
  const paths = items.map((item, i) => {
    const angle = (item.percentage / 100) * 360;
    const startAngle = cumulativeAngle;
    cumulativeAngle += angle;
    const startRad = (startAngle * Math.PI) / 180;
    const endRad = (cumulativeAngle * Math.PI) / 180;
    const x1 = cx + r * Math.cos(startRad);
    const y1 = cy + r * Math.sin(startRad);
    const x2 = cx + r * Math.cos(endRad);
    const y2 = cy + r * Math.sin(endRad);
    const largeArc = angle > 180 ? 1 : 0;
    return { d: `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`, color: colors[i % colors.length], label: item.label, percentage: item.percentage };
  });
  return (
    <section style={{ background: t.surfaceBg, padding: '80px 40px' }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <h2 style={{ fontFamily: t.hFont, fontWeight: 800, fontSize: 42, color: t.textPrimary, marginBottom: 14, letterSpacing: '-0.03em', textAlign: 'center' }}>{String(d.headline ?? 'Tokenomics')}</h2>
        {d.symbol && (
          <p style={{ fontFamily: t.bFont, fontSize: 14, color: t.textMuted, textAlign: 'center', marginBottom: 48, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            {String(d.symbol)} · Total Supply: {String(d.totalSupply ?? '')}
          </p>
        )}
        <div style={{ display: 'flex', alignItems: 'center', gap: 60, justifyContent: 'center', flexWrap: 'wrap' }}>
          <svg width={240} height={240} viewBox="0 0 240 240">
            {paths.map((p, i) => <path key={i} d={p.d} fill={p.color} />)}
            <circle cx={cx} cy={cy} r={55} fill={t.surfaceBg} />
          </svg>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {paths.map((p, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 12, height: 12, borderRadius: 3, background: p.color, flexShrink: 0 }} />
                <span style={{ fontFamily: t.bFont, fontSize: 14, color: t.textPrimary, flex: 1 }}>{p.label}</span>
                <span style={{ fontFamily: t.hFont, fontWeight: 700, fontSize: 16, color: p.color }}>{p.percentage}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function RoadmapBlock({ block, ds }: BlockProps) {
  const t = useTokens(ds);
  const d = block.data;
  type Phase = { phase: string; title: string; items: string; status: 'done' | 'active' | 'upcoming' };
  const phases = parseJson<Phase[]>(d.phases, []);
  const statusColors: Record<string, string> = { done: t.primary, active: t.accent, upcoming: t.border };
  const statusLabels: Record<string, string> = { done: 'Concluído', active: 'Em Progresso', upcoming: 'Em breve' };
  return (
    <section style={{ background: t.pageBg, padding: '80px 40px' }}>
      <div style={{ maxWidth: 960, margin: '0 auto' }}>
        <h2 style={{ fontFamily: t.hFont, fontWeight: 800, fontSize: 42, color: t.textPrimary, marginBottom: 56, letterSpacing: '-0.03em', textAlign: 'center' }}>{String(d.headline ?? 'Roadmap')}</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
          {phases.map((phase, i) => {
            const col = statusColors[phase.status] ?? t.border;
            const isActive = phase.status === 'active';
            return (
              <div key={i} style={{ background: t.cardBg, border: `1px solid ${isActive ? col + '80' : t.border}`, borderRadius: t.radLg, padding: '24px 20px', position: 'relative', overflow: 'hidden' }}>
                {isActive && <div style={{ position: 'absolute', inset: 0, background: `${col}08`, pointerEvents: 'none' }} />}
                <div style={{ fontFamily: t.bFont, fontSize: 11, color: col, letterSpacing: '0.08em', textTransform: 'uppercase', fontWeight: 700, marginBottom: 8 }}>{phase.phase}</div>
                <h3 style={{ fontFamily: t.hFont, fontWeight: 700, fontSize: 18, color: t.textPrimary, marginBottom: 16 }}>{phase.title}</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
                  {phase.items.split(',').map((item, j) => (
                    <div key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                      <span style={{ color: col, fontSize: 13, marginTop: 1, flexShrink: 0 }}>{phase.status === 'done' ? '✓' : phase.status === 'active' ? '◎' : '○'}</span>
                      <span style={{ fontFamily: t.bFont, fontSize: 13, color: t.textMuted, lineHeight: 1.5 }}>{item.trim()}</span>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, background: `${col}15`, borderRadius: '9999px', padding: '3px 10px', fontFamily: t.bFont, fontSize: 11, color: col, fontWeight: 600 }}>
                  <span style={{ width: 5, height: 5, borderRadius: '50%', background: col, display: 'inline-block' }} />
                  {statusLabels[phase.status]}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function CTABannerBlock({ block, ds }: BlockProps) {
  const t = useTokens(ds);
  const d = block.data;
  return (
    <section style={{ background: `linear-gradient(135deg, ${t.primary}25 0%, ${t.accent}15 100%)`, padding: '80px 40px', borderTop: `1px solid ${t.primary}30`, borderBottom: `1px solid ${t.primary}30`, textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: t.pageBg + 'cc', pointerEvents: 'none' }} />
      <div style={{ position: 'relative' }}>
        <h2 style={{ fontFamily: t.hFont, fontWeight: 800, fontSize: 44, color: t.textPrimary, marginBottom: 16, letterSpacing: '-0.03em' }}>{String(d.headline ?? '')}</h2>
        <p style={{ fontFamily: t.bFont, fontSize: 17, color: t.textMuted, maxWidth: 500, margin: '0 auto 40px', lineHeight: 1.7 }}>{String(d.subline ?? '')}</p>
        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          {d.cta1 && (
            <span style={{ fontFamily: t.bFont, fontWeight: 700, fontSize: 15, background: t.primary, color: '#fff', borderRadius: t.rad, padding: '14px 32px', cursor: 'pointer', boxShadow: `0 0 40px ${t.primary}60` }}>
              {String(d.cta1)}
            </span>
          )}
          {d.cta2 && (
            <span style={{ fontFamily: t.bFont, fontWeight: 500, fontSize: 15, border: `1px solid ${t.border}`, color: t.textPrimary, borderRadius: t.rad, padding: '13px 28px', cursor: 'pointer' }}>
              {String(d.cta2)}
            </span>
          )}
        </div>
      </div>
    </section>
  );
}

export function FAQBlock({ block, ds }: BlockProps) {
  const t = useTokens(ds);
  const d = block.data;
  type FAQItem = { question: string; answer: string };
  const items = parseJson<FAQItem[]>(d.items, []);
  return (
    <section style={{ background: t.surfaceBg, padding: '80px 40px' }}>
      <div style={{ maxWidth: 720, margin: '0 auto' }}>
        <h2 style={{ fontFamily: t.hFont, fontWeight: 800, fontSize: 42, color: t.textPrimary, marginBottom: 48, letterSpacing: '-0.03em', textAlign: 'center' }}>{String(d.headline ?? '')}</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {items.map((item, i) => (
            <div key={i} style={{ background: t.cardBg, border: `1px solid ${t.border}`, borderRadius: t.rad, padding: '20px 24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <h3 style={{ fontFamily: t.hFont, fontWeight: 600, fontSize: 16, color: t.textPrimary }}>{item.question}</h3>
                <span style={{ color: t.primary, fontSize: 18, flexShrink: 0 }}>+</span>
              </div>
              <p style={{ fontFamily: t.bFont, fontSize: 14, color: t.textMuted, lineHeight: 1.7, margin: 0 }}>{item.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PricingBlock({ block, ds }: BlockProps) {
  const t = useTokens(ds);
  const d = block.data;
  type PlanItem = { name: string; price: string; period: string; features: string; cta: string; featured: boolean };
  const plans = parseJson<PlanItem[]>(d.plans, []);
  return (
    <section style={{ background: t.pageBg, padding: '80px 40px' }}>
      <div style={{ maxWidth: 960, margin: '0 auto' }}>
        <h2 style={{ fontFamily: t.hFont, fontWeight: 800, fontSize: 42, color: t.textPrimary, marginBottom: 56, letterSpacing: '-0.03em', textAlign: 'center' }}>{String(d.headline ?? '')}</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, alignItems: 'start' }}>
          {plans.map((plan, i) => (
            <div key={i} style={{ background: plan.featured ? `${t.primary}15` : t.cardBg, border: `1px solid ${plan.featured ? t.primary + '60' : t.border}`, borderRadius: t.radLg, padding: '32px 28px', position: 'relative' }}>
              {plan.featured && (
                <div style={{ position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)', background: t.primary, color: '#fff', fontFamily: t.bFont, fontSize: 11, fontWeight: 700, padding: '4px 14px', borderRadius: '9999px', letterSpacing: '0.05em' }}>
                  POPULAR
                </div>
              )}
              <div style={{ fontFamily: t.bFont, fontSize: 13, color: t.textMuted, fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: 16 }}>{plan.name}</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 24 }}>
                <span style={{ fontFamily: t.hFont, fontWeight: 900, fontSize: 40, color: t.textPrimary, letterSpacing: '-0.04em' }}>{plan.price}</span>
                {plan.period && <span style={{ fontFamily: t.bFont, fontSize: 14, color: t.textMuted }}>{plan.period}</span>}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 28 }}>
                {plan.features.split(',').map((f, j) => (
                  <div key={j} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                    <span style={{ color: t.primary, fontSize: 14, flexShrink: 0, marginTop: 1 }}>✓</span>
                    <span style={{ fontFamily: t.bFont, fontSize: 14, color: t.textMuted, lineHeight: 1.5 }}>{f.trim()}</span>
                  </div>
                ))}
              </div>
              <span style={{ display: 'block', textAlign: 'center', fontFamily: t.bFont, fontWeight: 600, fontSize: 14, background: plan.featured ? t.primary : 'transparent', color: plan.featured ? '#fff' : t.primary, border: `1px solid ${t.primary}`, borderRadius: t.rad, padding: '11px 20px', cursor: 'pointer', boxShadow: plan.featured ? `0 0 24px ${t.primary}40` : 'none' }}>
                {plan.cta}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function NFTShowcaseBlock({ block, ds }: BlockProps) {
  const t = useTokens(ds);
  const d = block.data;
  type NFTItem = { name: string; price: string; rarity: string; badge: string };
  const items = parseJson<NFTItem[]>(d.items, []);
  const rarityColors: Record<string, string> = { Legendary: '#f59e0b', Epic: t.primary, Rare: t.accent, Uncommon: '#10b981' };
  return (
    <section style={{ background: t.surfaceBg, padding: '80px 40px' }}>
      <div style={{ maxWidth: 960, margin: '0 auto' }}>
        <h2 style={{ fontFamily: t.hFont, fontWeight: 800, fontSize: 42, color: t.textPrimary, marginBottom: 14, letterSpacing: '-0.03em', textAlign: 'center' }}>{String(d.headline ?? '')}</h2>
        {d.subline && <p style={{ fontFamily: t.bFont, fontSize: 16, color: t.textMuted, textAlign: 'center', marginBottom: 48 }}>{String(d.subline)}</p>}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
          {items.map((item, i) => {
            const rarityColor = rarityColors[item.rarity] ?? t.primary;
            return (
              <div key={i} style={{ background: t.cardBg, border: `1px solid ${t.border}`, borderRadius: t.radLg, overflow: 'hidden', cursor: 'pointer' }}>
                <div style={{ aspectRatio: '1', background: `linear-gradient(135deg, ${t.primary}30, ${t.accent}20, ${t.primary}15)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 48, position: 'relative' }}>
                  {item.badge}
                  <div style={{ position: 'absolute', bottom: 8, right: 8, background: `${rarityColor}20`, border: `1px solid ${rarityColor}50`, borderRadius: '9999px', padding: '2px 8px', fontFamily: t.bFont, fontSize: 10, color: rarityColor, fontWeight: 700 }}>{item.rarity}</div>
                </div>
                <div style={{ padding: '14px 16px' }}>
                  <div style={{ fontFamily: t.hFont, fontWeight: 700, fontSize: 15, color: t.textPrimary, marginBottom: 4 }}>{item.name}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontFamily: t.bFont, fontSize: 13, color: t.textMuted }}>Price</span>
                    <span style={{ fontFamily: t.hFont, fontWeight: 700, fontSize: 15, color: t.primary }}>{item.price}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function FooterBlock({ block, ds }: BlockProps) {
  const t = useTokens(ds);
  const d = block.data;
  const socialLinks = String(d.social ?? '').split(',').map(s => s.trim()).filter(Boolean);
  const cols = [
    { title: String(d.col1Title ?? ''), links: String(d.col1Links ?? '').split(',').map(s => s.trim()).filter(Boolean) },
    { title: String(d.col2Title ?? ''), links: String(d.col2Links ?? '').split(',').map(s => s.trim()).filter(Boolean) },
    { title: String(d.col3Title ?? ''), links: String(d.col3Links ?? '').split(',').map(s => s.trim()).filter(Boolean) },
  ];
  return (
    <footer style={{ background: t.pageBg, borderTop: `1px solid ${t.border}`, padding: '56px 40px 32px' }}>
      <div style={{ maxWidth: 960, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 40, marginBottom: 48 }}>
          <div>
            <div style={{ fontFamily: t.hFont, fontWeight: 800, fontSize: 22, color: t.primary, marginBottom: 12, letterSpacing: '-0.02em' }}>{d.logo ? String(d.logo) : 'BRAND'}</div>
            <p style={{ fontFamily: t.bFont, fontSize: 14, color: t.textMuted, lineHeight: 1.7, maxWidth: 240 }}>Building the future of decentralized finance, one block at a time.</p>
            <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
              {socialLinks.map((s, i) => (
                <span key={i} style={{ fontFamily: t.bFont, fontSize: 12, color: t.textMuted, border: `1px solid ${t.border}`, borderRadius: t.rad, padding: '4px 10px', cursor: 'pointer' }}>{s}</span>
              ))}
            </div>
          </div>
          {cols.map((col, i) => (
            <div key={i}>
              <div style={{ fontFamily: t.bFont, fontSize: 11, fontWeight: 700, color: t.textMuted, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 16 }}>{col.title}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {col.links.map((link, j) => (
                  <span key={j} style={{ fontFamily: t.bFont, fontSize: 14, color: t.textMuted, cursor: 'pointer' }}>{link}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div style={{ borderTop: `1px solid ${t.border}`, paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: t.bFont, fontSize: 13, color: t.textMuted }}>{String(d.copyright ?? '')}</span>
          <span style={{ fontFamily: t.bFont, fontSize: 13, color: t.textMuted + '80' }}>Built with 2AG</span>
        </div>
      </div>
    </footer>
  );
}

export function BlockRenderer({ block, ds }: { block: PageBlock; ds: DesignSystem }) {
  switch (block.type) {
    case 'nav': return <NavBlock block={block} ds={ds} />;
    case 'hero-center': return <HeroCenterBlock block={block} ds={ds} />;
    case 'web3-hero': return <Web3HeroBlock block={block} ds={ds} />;
    case 'features-grid': return <FeaturesGridBlock block={block} ds={ds} />;
    case 'stats-row': return <StatsRowBlock block={block} ds={ds} />;
    case 'tokenomics': return <TokenomicsBlock block={block} ds={ds} />;
    case 'roadmap': return <RoadmapBlock block={block} ds={ds} />;
    case 'cta-banner': return <CTABannerBlock block={block} ds={ds} />;
    case 'faq': return <FAQBlock block={block} ds={ds} />;
    case 'pricing': return <PricingBlock block={block} ds={ds} />;
    case 'nft-showcase': return <NFTShowcaseBlock block={block} ds={ds} />;
    case 'footer': return <FooterBlock block={block} ds={ds} />;
    default: return null;
  }
}
