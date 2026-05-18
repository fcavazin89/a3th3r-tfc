import { callLLMStructured } from "./llm";
import type { AgentContext, CritiqueItem } from "./types";

const SYSTEM_PROMPT = `You are a Design Critique Agent. Review the proposed design system and identify issues.
Focus on: visual balance, color harmony, font pairings, spacing consistency, and overall cohesion.
Return ONLY valid JSON array, no extra text. Format: [{"severity":"medium","category":"color","message":"...","suggestion":"..."}]`;

export async function designCritiqueAgent(ctx: AgentContext): Promise<CritiqueItem[]> {
  const prompt = `Review this design system:
${JSON.stringify(ctx.designSystem || {}, null, 2)}
User prompt: ${ctx.prompt}

Return JSON array:
[{
  "severity": "medium",
  "category": "color",
  "message": "High saturation may cause eye strain",
  "suggestion": "Consider reducing primary saturation to 80%"
}]`;

  const result = await callLLMStructured<CritiqueItem[]>(SYSTEM_PROMPT, prompt);
  return (result || []).map(item => ({
    ...item,
    agentName: "Design Critique",
    severity: item.severity as "low" | "medium" | "high",
  }));
}
