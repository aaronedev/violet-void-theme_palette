/**
 * Violet Void Color Palette
 * https://github.com/aaronedev/violet-void-theme
 */

export interface ColorPalette {
  name: string;
  hex: string;
  rgb: [number, number, number];
  hsl: [number, number, number];
  usage: string;
}

export const colors = {
  // Backgrounds
  bg: '#050505',
  bgDark: '#0e0e0e',
  bgHighlight: '#191919',
  bgSelection: '#0f0f0f',
  
  // Foregrounds
  fg: '#f0f0f5',
  fgDark: '#303030',
  fgMuted: '#414141',
  fgComment: '#4c4c4c',
  
  // Accent colors
  red: '#ff1a67',
  redBright: '#ff004b',
  green: '#42ff97',
  greenBright: '#42ffad',
  blue: '#29adff',
  blueBright: '#c7b8ff',
  cyan: '#00a8a4',
  cyanBright: '#00fff9',
  magenta: '#fd007f',
  magentaBright: '#fd0098',
  purple: '#7c60d1',
  purpleBright: '#fd7cff',
  orange: '#ff7c7e',
  yellow: '#ffd93d',
  
  // ANSI colors
  black: '#181818',
  blackBright: '#1b1b1b',
  white: '#414141',
  whiteBright: '#e7e7e7',
} as const;

export const palette: Record<string, ColorPalette> = {
  bg: {
    name: 'Background',
    hex: colors.bg,
    rgb: [5, 5, 5],
    hsl: [0, 0, 2],
    usage: 'Main background',
  },
  fg: {
    name: 'Foreground',
    hex: colors.fg,
    rgb: [240, 240, 245],
    hsl: [240, 14, 95],
    usage: 'Main text',
  },
  // ... add more as needed
};

// Utility functions
export function hexToRgb(hex: string): [number, number, number] {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) throw new Error(`Invalid hex color: ${hex}`);
  return [
    parseInt(result[1], 16),
    parseInt(result[2], 16),
    parseInt(result[3], 16),
  ];
}

export function hexToHsl(hex: string): [number, number, number] {
  const [r, g, b] = hexToRgb(hex);
  const rNorm = r / 255;
  const gNorm = g / 255;
  const bNorm = b / 255;
  
  const max = Math.max(rNorm, gNorm, bNorm);
  const min = Math.min(rNorm, gNorm, bNorm);
  const l = (max + min) / 2;
  
  if (max === min) return [0, 0, Math.round(l * 100)];
  
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  
  let h = 0;
  if (max === rNorm) h = ((gNorm - bNorm) / d + (gNorm < bNorm ? 6 : 0)) / 6;
  else if (max === gNorm) h = ((bNorm - rNorm) / d + 2) / 6;
  else h = ((rNorm - gNorm) / d + 4) / 6;
  
  return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
}

export default colors;
