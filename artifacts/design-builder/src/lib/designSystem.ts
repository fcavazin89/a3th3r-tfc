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

export const defaultDesignSystem: DesignSystem = {
  brandName: 'Acme Corp',
  preset: 'bold',
  primaryHue: 258,
  primarySat: 100,
  headingFont: 'Inter',
  bodyFont: 'Inter',
  typeScale: 1.25,
  baseSpacing: 4,
  radius: 8,
  components: {
    buttons: true,
    cards: true,
    inputs: true,
    badges: true,
    alerts: true,
    typography: true,
  }
};
