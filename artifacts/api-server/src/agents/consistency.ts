import { callLLMStructured } from "./llm";
import type { AgentContext, CritiqueItem } from "./types";

const SYSTEM_PROMPT = `You are a Consistency Agent. Check if the design system elements work together coherently.
Look for: mismatched styles, conflicting design decisions, and gaps in the component system.
Return ONLY valid JSON array, no extra text. Format: [{"severity":"medium","category":"consistency","message":"...","suggestion":"..."}]`;

export async function consistencyAgent(ctx: AgentContext): Promise<CritiqueItem[]> {
  const prompt = `Review this design system for consistency:
${JSON.stringify(ctx.designSystem || {}, null, 2)}

Return JSON:
[{
  "severity": "medium",
  "category": "consistency",
  "message": "Body font may not pair well with heading font for long-form content",
  "suggestion": "Consider a more readable body font for paragraphs"
}]`;

  const result = await callLLMStructured<CritiqueItem[]>(SYSTEM_PROMPT, prompt);
  return (result || []).map(item => ({
    ...item,
    agentName: "Consistency Agent",
    severity: item.severity as "low" | "medium" | "high",
  }));
}
