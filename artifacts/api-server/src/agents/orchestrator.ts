import type { AgentContext, AgentResult, AgentSuggestion, CritiqueItem, DesignSystemSpec, SwarmRequest } from "./types";
import { brandAgent } from "./brand";
import { colorAgent } from "./color";
import { typographyAgent } from "./typography";
import { componentAgent } from "./component";
import { web3Agent } from "./web3";
import { layoutAgent } from "./layout";
import { designCritiqueAgent } from "./design-critique";
import { accessibilityAgent } from "./accessibility";
import { consistencyAgent } from "./consistency";
import { web3CritiqueAgent } from "./web3-critique";

const DEFAULT_DESIGN: DesignSystemSpec = {
  brandName: "A3TH3R",
  preset: "futuristic",
  primaryHue: 255,
  primarySat: 100,
  headingFont: "Orbitron",
  bodyFont: "Inter",
  typeScale: 1.25,
  baseSpacing: 4,
  radius: 2,
  components: {
    buttons: true,
    cards: true,
    inputs: true,
    badges: true,
    alerts: true,
    typography: true,
  },
  blocks: ["nav", "web3-hero", "features-grid", "stats-row", "cta-banner", "footer"],
};

async function runGenerativeAgents(ctx: AgentContext): Promise<AgentSuggestion[]> {
  const agents = [brandAgent, colorAgent, typographyAgent, componentAgent, web3Agent, layoutAgent];
  const suggestions: AgentSuggestion[] = [];

  for (const agent of agents) {
    const suggestion = await agent(ctx);
    suggestions.push(suggestion);
    Object.assign(ctx.designSystem!, suggestion.changes);
  }

  return suggestions;
}

async function runCritiqueAgents(ctx: AgentContext): Promise<CritiqueItem[]> {
  const agents = [designCritiqueAgent, accessibilityAgent, consistencyAgent, web3CritiqueAgent];
  const allCritique: CritiqueItem[] = [];

  for (const agent of agents) {
    const items = await agent(ctx);
    allCritique.push(...items);
  }

  return allCritique;
}

export async function orchestrateSwarm(request: SwarmRequest): Promise<AgentResult> {
  const ctx: AgentContext = {
    prompt: request.prompt,
    brandName: request.brandName,
    designSystem: { ...DEFAULT_DESIGN },
  };

  let suggestions: AgentSuggestion[] = [];
  let critique: CritiqueItem[] = [];

  if (request.mode === "generate" || request.mode === "full") {
    suggestions = await runGenerativeAgents(ctx);
  }

  if (request.mode === "critique" || request.mode === "full") {
    critique = await runCritiqueAgents(ctx);
  }

  if (request.mode === "critique") {
    return { suggestions: [], critique, finalDesign: ctx.designSystem };
  }

  return {
    suggestions,
    critique,
    finalDesign: ctx.designSystem,
  };
}
