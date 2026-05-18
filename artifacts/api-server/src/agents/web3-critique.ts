import { callLLMStructured } from "./llm";
import type { AgentContext, CritiqueItem } from "./types";

const SYSTEM_PROMPT = `You are a Web3 UX Critique Agent. Review the design for Web3-specific UX patterns.
Check for: wallet connection UI, transaction feedback, token displays, gas/network indicators, and blockchain-specific patterns.
Return ONLY valid JSON array, no extra text. Format: [{"severity":"medium","category":"web3-ux","message":"...","suggestion":"..."}]`;

export async function web3CritiqueAgent(ctx: AgentContext): Promise<CritiqueItem[]> {
  const prompt = `User prompt: ${ctx.prompt}
Design system: ${JSON.stringify(ctx.designSystem || {}, null, 2)}

Return JSON:
[{
  "severity": "medium",
  "category": "web3-ux",
  "message": "Consider adding wallet connection states (disconnected/connecting/connected/error)",
  "suggestion": "Include a wallet status indicator in the navigation component"
}]`;

  const result = await callLLMStructured<CritiqueItem[]>(SYSTEM_PROMPT, prompt);
  return (result || []).map(item => ({
    ...item,
    agentName: "Web3 UX Critique",
    severity: item.severity as "low" | "medium" | "high",
  }));
}
