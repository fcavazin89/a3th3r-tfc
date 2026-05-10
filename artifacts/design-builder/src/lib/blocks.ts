export type BlockType =
  | 'nav'
  | 'hero-center'
  | 'web3-hero'
  | 'features-grid'
  | 'stats-row'
  | 'tokenomics'
  | 'roadmap'
  | 'cta-banner'
  | 'faq'
  | 'pricing'
  | 'nft-showcase'
  | 'footer';

export interface PageBlock {
  id: string;
  type: BlockType;
  data: Record<string, unknown>;
}

export interface BlockMeta {
  type: BlockType;
  label: string;
  category: 'navigation' | 'hero' | 'content' | 'web3' | 'footer';
  description: string;
  emoji: string;
}

export const BLOCK_META: BlockMeta[] = [
  { type: 'nav', label: 'Navigation', category: 'navigation', description: 'Barra de navegação com links e CTA', emoji: '≡' },
  { type: 'hero-center', label: 'Hero Centralizado', category: 'hero', description: 'Hero com headline e botões de CTA', emoji: '⬛' },
  { type: 'web3-hero', label: 'Web3 Hero', category: 'web3', description: 'Hero DeFi com wallet connect e stats', emoji: '⚡' },
  { type: 'features-grid', label: 'Features Grid', category: 'content', description: 'Cards de funcionalidades em grid', emoji: '⊞' },
  { type: 'stats-row', label: 'Stats Row', category: 'content', description: 'Métricas e números chave', emoji: '▦' },
  { type: 'tokenomics', label: 'Tokenomics', category: 'web3', description: 'Distribuição de tokens', emoji: '◎' },
  { type: 'roadmap', label: 'Roadmap', category: 'web3', description: 'Fases e marcos do projeto', emoji: '→' },
  { type: 'cta-banner', label: 'CTA Banner', category: 'content', description: 'Seção call-to-action full width', emoji: '▬' },
  { type: 'faq', label: 'FAQ', category: 'content', description: 'Perguntas frequentes', emoji: '?' },
  { type: 'pricing', label: 'Pricing', category: 'content', description: 'Planos e preços', emoji: '◈' },
  { type: 'nft-showcase', label: 'NFT Showcase', category: 'web3', description: 'Galeria de NFTs', emoji: '◇' },
  { type: 'footer', label: 'Footer', category: 'footer', description: 'Rodapé com links e social', emoji: '▁' },
];

export const BLOCK_DEFAULTS: Record<BlockType, Record<string, unknown>> = {
  nav: {
    logo: 'A3TH3R',
    links: 'Protocol, Docs, Community, Blog',
    cta: 'Launch App',
    hasWallet: true,
  },
  'hero-center': {
    badge: 'Next Generation Protocol',
    headline: 'Build the Future\nof Decentralized Finance',
    subline: 'A powerful, secure, and composable DeFi protocol designed for the next generation of on-chain applications.',
    cta1: 'Get Started',
    cta2: 'Read Docs',
  },
  'web3-hero': {
    badge: 'LIVE ON MAINNET',
    headline: 'The Most Powerful\nDeFi Protocol',
    subline: 'Permissionless. Composable. Unstoppable. Join millions of users building the decentralized future.',
    cta1: 'Connect Wallet',
    cta2: 'Explore Protocol',
    stat1Value: '$2.4B',
    stat1Label: 'Total Value Locked',
    stat2Value: '180K+',
    stat2Label: 'Active Users',
    stat3Value: '99.9%',
    stat3Label: 'Uptime',
  },
  'features-grid': {
    headline: 'Built for Builders',
    subline: 'Everything you need to build, deploy, and scale your on-chain protocol.',
    cols: 3,
    items: JSON.stringify([
      { icon: '⚡', title: 'Lightning Fast', description: 'Optimized smart contracts with minimal gas costs and sub-second finality.' },
      { icon: '🔐', title: 'Audited & Secure', description: 'Battle-tested contracts audited by leading security firms.' },
      { icon: '🔗', title: 'Composable', description: 'Built with composability in mind. Integrate with any DeFi protocol.' },
      { icon: '🌐', title: 'Multi-Chain', description: 'Deploy across Ethereum, Arbitrum, Optimism, Base and more.' },
      { icon: '📊', title: 'Analytics', description: 'Monitor positions, yields, and portfolio in real-time.' },
      { icon: '🏛️', title: 'DAO Governed', description: 'Fully decentralized governance. Token holders vote on parameters.' },
    ]),
  },
  'stats-row': {
    items: JSON.stringify([
      { value: '$4.2B', label: 'Total Value Locked' },
      { value: '2.1M', label: 'Transactions' },
      { value: '180K', label: 'Active Wallets' },
      { value: '47', label: 'Integrations' },
    ]),
  },
  tokenomics: {
    headline: 'Tokenomics',
    symbol: 'TOKEN',
    totalSupply: '1,000,000,000',
    items: JSON.stringify([
      { label: 'Community & Ecosystem', percentage: 40 },
      { label: 'Team & Advisors', percentage: 20 },
      { label: 'Treasury', percentage: 15 },
      { label: 'Investors', percentage: 15 },
      { label: 'Liquidity', percentage: 10 },
    ]),
  },
  roadmap: {
    headline: 'Roadmap',
    phases: JSON.stringify([
      { phase: 'Q1 2024', title: 'Foundation', items: 'Core contracts, Security audit, Testnet launch', status: 'done' },
      { phase: 'Q2 2024', title: 'Launch', items: 'Mainnet deployment, DEX integration, Token launch', status: 'done' },
      { phase: 'Q3 2024', title: 'Growth', items: 'Cross-chain bridge, Mobile app, Governance v2', status: 'active' },
      { phase: 'Q4 2024', title: 'Scale', items: 'L2 expansion, Institutional tools, SDK release', status: 'upcoming' },
    ]),
  },
  'cta-banner': {
    headline: 'Ready to Build on the Future?',
    subline: 'Join thousands of developers and protocols already using our infrastructure.',
    cta1: 'Start Building',
    cta2: 'Talk to Sales',
  },
  faq: {
    headline: 'Frequently Asked Questions',
    items: JSON.stringify([
      { question: 'What is this protocol?', answer: 'A decentralized finance protocol that enables permissionless lending, borrowing, and yield generation across multiple blockchains.' },
      { question: 'Is the protocol audited?', answer: 'Yes, our smart contracts have been audited by multiple leading security firms including Trail of Bits, OpenZeppelin, and Certik.' },
      { question: 'How do I get started?', answer: 'Connect your wallet, deposit assets, and start earning yield instantly. No KYC required, fully permissionless.' },
      { question: 'What chains are supported?', answer: 'We support Ethereum, Arbitrum, Optimism, Base, Polygon, and BNB Chain with more chains coming soon.' },
    ]),
  },
  pricing: {
    headline: 'Simple, Transparent Pricing',
    plans: JSON.stringify([
      { name: 'Starter', price: 'Free', period: '', features: 'Up to 10 API calls/sec, 1 environment, Community support, Basic analytics', cta: 'Get Started', featured: false },
      { name: 'Builder', price: '$99', period: '/month', features: 'Up to 1000 API calls/sec, 5 environments, Priority support, Advanced analytics, Custom webhooks', cta: 'Start Free Trial', featured: true },
      { name: 'Enterprise', price: 'Custom', period: '', features: 'Unlimited API calls, Unlimited environments, Dedicated support, SLA guarantee, Custom integrations', cta: 'Contact Sales', featured: false },
    ]),
  },
  'nft-showcase': {
    headline: 'Featured Collection',
    subline: 'Explore our curated selection of digital assets',
    items: JSON.stringify([
      { name: 'Genesis #001', price: '2.4 ETH', rarity: 'Legendary', badge: '🔥' },
      { name: 'Cosmic #042', price: '1.2 ETH', rarity: 'Epic', badge: '⭐' },
      { name: 'Void #113', price: '0.8 ETH', rarity: 'Rare', badge: '💎' },
      { name: 'Neon #256', price: '0.5 ETH', rarity: 'Uncommon', badge: '✨' },
    ]),
  },
  footer: {
    copyright: '© 2024 Brand Inc. All rights reserved.',
    col1Title: 'Protocol',
    col1Links: 'Docs, API, Whitepaper, Security',
    col2Title: 'Community',
    col2Links: 'Discord, Twitter, Telegram, Forum',
    col3Title: 'Company',
    col3Links: 'About, Blog, Careers, Contact',
    social: 'Twitter, Discord, Telegram, GitHub',
  },
};

export function createBlock(type: BlockType): PageBlock {
  return {
    id: Math.random().toString(36).slice(2, 10),
    type,
    data: JSON.parse(JSON.stringify(BLOCK_DEFAULTS[type])),
  };
}

export function parseJson<T>(val: unknown, fallback: T): T {
  if (typeof val !== 'string') return fallback;
  try { return JSON.parse(val) as T; } catch { return fallback; }
}
