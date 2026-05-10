export function hslToHex(h: number, s: number, l: number): string {
  l /= 100;
  const a = s * Math.min(l, 1 - l) / 100;
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color).toString(16).padStart(2, '0');
  };
  return `#${f(0)}${f(8)}${f(4)}`;
}

export function generateShadeScale(h: number, s: number) {
  // 50 -> 950 mapped to lightness from 95 down to 10
  const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
  const scale: Record<number, { h: number; s: number; l: number; hex: string }> = {};

  shades.forEach((shade, i) => {
    const l = 95 - (i * 8.5); // Roughly maps 0->95, 10->10
    scale[shade] = {
      h,
      s,
      l,
      hex: hslToHex(h, s, l)
    };
  });

  return scale;
}

export function getSecondaryHue(h: number) {
  return (h + 180) % 360;
}

export function getAccentHue(h: number) {
  return (h + 30) % 360;
}
