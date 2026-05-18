import { callLLMStructured } from "./llm";
import type { AgentContext, AgentSuggestion } from "./types";

const SYSTEM_PROMPT = `You are a Brand Strategist Agent for a Web3 design system builder.
Analyze the brand name, industry, and user prompt to define the design direction.
Return ONLY valid JSON, no extra text. Format: {"reasoning":"...","preset":"futuristic","brandName":"...","personality":"..."}`;

export async function brandAgent(ctx: AgentContext): Promise<AgentSuggestion> {
  const prompt = `Brand: ${ctx.brandName || ctx.prompt.split(" ").slice(0, 3).join(" ")}
User prompt: ${ctx.prompt}
Current design: ${JSON.stringify(ctx.designSystem || {})}

Return a JSON object with:
{
  "reasoning": "why this direction fits the brand",
  "preset": "futuristic",
  "brandName": "A3TH3R",
  "personality": "bold, innovative, web3-native"
}`;

  const result = await callLLMStructured<{
    reasoning: string;
    preset: string;
    brandName: string;
    personality: string;
  }>(SYSTEM_PROMPT, prompt);

  return {
    agentName: "Brand Strategist",
    description: `Brand direction: ${result.personality}`,
    changes: {
      brandName: result.brandName,
      preset: result.preset as AgentSuggestion["changes"]["preset"],
    },
    reasoning: result.reasoning,
  };
}
