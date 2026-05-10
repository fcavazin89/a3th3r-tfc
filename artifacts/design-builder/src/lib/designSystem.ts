export interface DesignSystem {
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
}

// A3TH3R brand defaults — Picasso Purple + Orbitron + Futuristic
export const defaultDesignSystem: DesignSystem = {
  brandName: 'A3TH3R',
  preset: 'futuristic',
  primaryHue: 255,    // Picasso Purple #7A4DFF
  primarySat: 100,
  headingFont: 'Orbitron',
  bodyFont: 'Inter',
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
  }
};
