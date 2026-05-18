import { callLLMStructured } from "./llm";
import type { AgentContext, AgentSuggestion } from "./types";

const SYSTEM_PROMPT = `You are a Layout Architect Agent for Web3 landing pages.
Recommend page structure, spacing rhythm, and visual hierarchy.
Return ONLY valid JSON with no extra text. Format: {"reasoning":"...","baseSpacing":4,"layoutDescription":"..."}`;

export async function layoutAgent(ctx: AgentContext): Promise<AgentSuggestion> {
  const prompt = `User prompt: ${ctx.prompt}
Blocks: ${(ctx.designSystem?.blocks || []).join(", ")}

Return JSON:
{
  "reasoning": "layout rationale",
  "baseSpacing": 4,
  "layoutDescription": "Full-width sections with generous padding and clear visual hierarchy"
}`;

  const result = await callLLMStructured<{
    reasoning: string;
    baseSpacing: number;
    layoutDescription: string;
  }>(SYSTEM_PROMPT, prompt);

  return {
    agentName: "Layout Architect",
    description: result.layoutDescription,
    changes: {
      baseSpacing: Math.max(2, Math.min(8, result.baseSpacing)),
    },
    reasoning: result.reasoning,
  };
}
