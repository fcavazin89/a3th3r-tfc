export const presets = {
  minimal: {
    primaryHue: 0,
    primarySat: 0,
    headingFont: 'Inter',
    bodyFont: 'Inter',
    radius: 4,
  },
  bold: {
    primaryHue: 258,
    primarySat: 100,
    headingFont: 'Space Grotesk',
    bodyFont: 'Inter',
    radius: 8,
  },
  elegant: {
    primaryHue: 35,
    primarySat: 30,
    headingFont: 'Playfair Display',
    bodyFont: 'Lato',
    radius: 12,
  },
  technical: {
    primaryHue: 210,
    primarySat: 80,
    headingFont: 'JetBrains Mono',
    bodyFont: 'Inter',
    radius: 0,
  },
  futuristic: {
    primaryHue: 255,
    primarySat: 100,
    headingFont: 'Orbitron',
    bodyFont: 'Inter',
    radius: 2,
  },
  artistic: {
    primaryHue: 45,
    primarySat: 80,
    headingFont: 'Cormorant Garamond',
    bodyFont: 'Nunito',
    radius: 16,
  }
};

export const googleFontsPairs = [
  { heading: 'Inter', body: 'Inter' },
  { heading: 'Space Grotesk', body: 'Inter' },
  { heading: 'Playfair Display', body: 'Lato' },
  { heading: 'JetBrains Mono', body: 'Inter' },
  { heading: 'Orbitron', body: 'Inter' },
  { heading: 'Cormorant Garamond', body: 'Nunito' },
  { heading: 'Outfit', body: 'Inter' },
  { heading: 'Satoshi', body: 'Inter' }, // note: Satoshi isn't standard google font, using DM Sans instead
  { heading: 'DM Sans', body: 'Inter' },
];
