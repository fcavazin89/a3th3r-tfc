import { callLLMStructured } from "./llm";
import type { AgentContext, AgentSuggestion } from "./types";

const SYSTEM_PROMPT = `You are a Typography Agent for Web3 design systems.
Recommend font pairings based on brand personality and design context.
Available heading fonts: Inter, Space Grotesk, Playfair Display, JetBrains Mono, Orbitron, Cormorant Garamond, Outfit, DM Sans
Available body fonts: Inter, Lato, Nunito, Space Mono, DM Sans
For Web3: Orbitron/Inter for futuristic, Space Grotesk/Inter for modern, JetBrains Mono/Inter for technical.
Return ONLY valid JSON, no extra text. Format: {"reasoning":"...","headingFont":"Orbitron","bodyFont":"Inter","typeScale":1.25}`;

export async function typographyAgent(ctx: AgentContext): Promise<AgentSuggestion> {
  const prompt = `User prompt: ${ctx.prompt}
Preset: ${ctx.designSystem?.preset || "futuristic"}
Current: heading="${ctx.designSystem?.headingFont || ""}" body="${ctx.designSystem?.bodyFont || ""}" scale=${ctx.designSystem?.typeScale || 1.25}

Return JSON:
{
  "reasoning": "why this pairing works",
  "headingFont": "Orbitron",
  "bodyFont": "Inter",
  "typeScale": 1.25
}`;

  const result = await callLLMStructured<{
    reasoning: string;
    headingFont: string;
    bodyFont: string;
    typeScale: number;
  }>(SYSTEM_PROMPT, prompt);

  return {
    agentName: "Typography Agent",
    description: `${result.headingFont} + ${result.bodyFont} (scale: ${result.typeScale})`,
    changes: {
      headingFont: result.headingFont,
      bodyFont: result.bodyFont,
      typeScale: Math.max(1.1, Math.min(1.6, result.typeScale)),
    },
    reasoning: result.reasoning,
  };
}
