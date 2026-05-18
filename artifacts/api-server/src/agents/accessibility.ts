import { callLLMStructured } from "./llm";
import type { AgentContext, CritiqueItem } from "./types";

const SYSTEM_PROMPT = `You are an Accessibility Agent for design systems. Review color contrast, font sizes, touch targets, and readability.
Return ONLY valid JSON array, no extra text. Format: [{"severity":"high","category":"contrast","message":"...","suggestion":"..."}]`;

export async function accessibilityAgent(ctx: AgentContext): Promise<CritiqueItem[]> {
  const prompt = `Review this design system for accessibility:
${JSON.stringify(ctx.designSystem || {}, null, 2)}

Return JSON array:
[{
  "severity": "high",
  "category": "contrast",
  "message": "Primary color may not have sufficient contrast on dark backgrounds",
  "suggestion": "Ensure text on primary backgrounds uses white or light gray (#f0f0f0)"
}]`;

  const result = await callLLMStructured<CritiqueItem[]>(SYSTEM_PROMPT, prompt);
  return (result || []).map(item => ({
    ...item,
    agentName: "Accessibility Agent",
    severity: item.severity as "low" | "medium" | "high",
  }));
}
