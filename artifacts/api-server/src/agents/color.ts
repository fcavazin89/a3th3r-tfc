import { callLLMStructured } from "./llm";
import type { AgentContext, AgentSuggestion } from "./types";

const SYSTEM_PROMPT = `You are a Color Theory Agent for Web3 design systems.
Generate harmonious color palettes based on brand personality and industry.
For Web3/DeFi: deep purples, electric blues, neon accents, dark backgrounds.
Return ONLY valid JSON, no extra text. Format: {"reasoning":"...","primaryHue":255,"primarySat":100,"paletteDescription":"..."}`;

export async function colorAgent(ctx: AgentContext): Promise<AgentSuggestion> {
  const prompt = `User prompt: ${ctx.prompt}
Brand: ${ctx.designSystem?.brandName || ctx.brandName || "Unknown"}
Current design: ${JSON.stringify(ctx.designSystem || {})}

Return a JSON:
{
  "reasoning": "why these colors fit",
  "primaryHue": 255,
  "primarySat": 100,
  "paletteDescription": "Deep purple primary with electric blue secondary"
}`;

  const result = await callLLMStructured<{
    reasoning: string;
    primaryHue: number;
    primarySat: number;
    paletteDescription: string;
  }>(SYSTEM_PROMPT, prompt);

  return {
    agentName: "Color Palette Agent",
    description: result.paletteDescription,
    changes: {
      primaryHue: Math.max(0, Math.min(360, result.primaryHue)),
      primarySat: Math.max(0, Math.min(100, result.primarySat)),
    },
    reasoning: result.reasoning,
  };
}
