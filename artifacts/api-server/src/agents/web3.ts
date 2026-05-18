import { callLLMStructured } from "./llm";
import type { AgentContext, AgentSuggestion } from "./types";

const SYSTEM_PROMPT = `You are a Web3 Specialist Agent. Analyze the project type and recommend Web3-specific UI patterns.
Available blocks: nav, hero-center, web3-hero, features-grid, stats-row, tokenomics, roadmap, cta-banner, faq, pricing, nft-showcase, footer
Return ONLY valid JSON, no extra text. Format: {"reasoning":"...","recommendedBlocks":["web3-hero","tokenomics"],"web3Features":["wallet connect"]}`;

export async function web3Agent(ctx: AgentContext): Promise<AgentSuggestion> {
  const prompt = `User prompt: ${ctx.prompt}
Current design: ${JSON.stringify(ctx.designSystem || {})}

Return JSON:
{
  "reasoning": "which web3 features this project needs",
  "recommendedBlocks": ["web3-hero", "tokenomics", "roadmap"],
  "web3Features": ["wallet connect", "token display", "defi dashboard"]
}`;

  const result = await callLLMStructured<{
    reasoning: string;
    recommendedBlocks: string[];
    web3Features: string[];
  }>(SYSTEM_PROMPT, prompt);

  const validBlocks = ["nav", "hero-center", "web3-hero", "features-grid", "stats-row", "tokenomics", "roadmap", "cta-banner", "faq", "pricing", "nft-showcase", "footer"];
  const blocks = (result.recommendedBlocks || []).filter(b => validBlocks.includes(b));

  return {
    agentName: "Web3 Specialist",
    description: `Blocks: ${blocks.join(", ")}`,
    changes: { blocks },
    reasoning: result.reasoning,
  };
}
