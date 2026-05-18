export interface AgentContext {
  prompt: string;
  brandName?: string;
  designSystem?: Partial<DesignSystemSpec>;
}

export interface DesignSystemSpec {
  brandName: string;
  preset: 'minimal' | 'bold' | 'elegant' | 'technical' | 'futuristic' | 'artistic';
  primaryHue: number;
  primarySat: number;
  headingFont: string;
  bodyFont: string;
  typeScale: number;
  baseSpacing: number;
  radius: number;
  components: {
    buttons: boolean;
    cards: boolean;
    inputs: boolean;
    badges: boolean;
    alerts: boolean;
    typography: boolean;
  };
  blocks?: string[];
}

export interface AgentSuggestion {
  agentName: string;
  description: string;
  changes: Partial<DesignSystemSpec>;
  reasoning: string;
}

export interface CritiqueItem {
  agentName: string;
  severity: 'low' | 'medium' | 'high';
  category: string;
  message: string;
  suggestion: string;
}

export interface AgentResult {
  suggestions: AgentSuggestion[];
  critique: CritiqueItem[];
  finalDesign?: DesignSystemSpec;
}

export interface SwarmRequest {
  prompt: string;
  brandName?: string;
  mode: 'generate' | 'critique' | 'full';
}

export interface SwarmResponse {
  success: boolean;
  result: AgentResult;
}
