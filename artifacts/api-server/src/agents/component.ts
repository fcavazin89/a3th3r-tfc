import { callLLMStructured } from "./llm";
import type { AgentContext, AgentSuggestion } from "./types";

const SYSTEM_PROMPT = `You are a Component Designer Agent for Web3 design systems.
Decide which UI components to enable and how they should be styled.
Components: buttons, cards, inputs, badges, alerts, typography.
Return ONLY valid JSON, no extra text. Format: {"reasoning":"...","components":{"buttons":true,"cards":true,"inputs":true,"badges":true,"alerts":true,"typography":true},"baseSpacing":4,"radius":2}`;

export async function componentAgent(ctx: AgentContext): Promise<AgentSuggestion> {
  const prompt = `User prompt: ${ctx.prompt}
Current design: ${JSON.stringify(ctx.designSystem || {})}

Return JSON:
{
  "reasoning": "why these components are needed",
  "components": { "buttons": true, "cards": true, "inputs": true, "badges": true, "alerts": true, "typography": true },
  "baseSpacing": 4,
  "radius": 2
}`;

  const result = await callLLMStructured<{
    reasoning: string;
    components: Record<string, boolean>;
    baseSpacing: number;
    radius: number;
  }>(SYSTEM_PROMPT, prompt);

  return {
    agentName: "Component Designer",
    description: `Spacing: ${result.baseSpacing}px, Radius: ${result.radius}px`,
    changes: {
      components: {
        buttons: result.components?.buttons ?? true,
        cards: result.components?.cards ?? true,
        inputs: result.components?.inputs ?? true,
        badges: result.components?.badges ?? true,
        alerts: result.components?.alerts ?? true,
        typography: result.components?.typography ?? true,
      },
      baseSpacing: Math.max(2, Math.min(12, result.baseSpacing)),
      radius: Math.max(0, Math.min(24, result.radius)),
    },
    reasoning: result.reasoning,
  };
}
