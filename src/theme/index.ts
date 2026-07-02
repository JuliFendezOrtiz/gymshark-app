/** Design tokens for the Gymshark app. Single source of truth for styling. */

export const colors = {
  // Brand
  brandBlack: '#0A0A0A',
  brandWhite: '#FFFFFF',
  accent: '#1D1D1F',
  // Semantic states (used in challenges/layout status)
  success: '#22C55E',
  warning: '#F59E0B',
  error: '#EF4444',
  selected: '#FACC15',
  // Greyscale
  grey900: '#111111',
  grey700: '#333333',
  grey500: '#777777',
  grey300: '#CCCCCC',
  grey100: '#F2F2F2',
  // Backgrounds
  background: '#FFFFFF',
  backgroundDark: '#0A0A0A',
  surface: '#FAFAFA',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const radius = {
  sm: 6,
  md: 12,
  lg: 20,
  pill: 999,
} as const;

export const typography = {
  display: {fontSize: 32, fontWeight: '800' as const, lineHeight: 38},
  h1: {fontSize: 24, fontWeight: '700' as const, lineHeight: 30},
  h2: {fontSize: 20, fontWeight: '700' as const, lineHeight: 26},
  body: {fontSize: 16, fontWeight: '400' as const, lineHeight: 22},
  caption: {fontSize: 13, fontWeight: '400' as const, lineHeight: 18},
  button: {fontSize: 16, fontWeight: '600' as const, lineHeight: 20},
} as const;

export const theme = {colors, spacing, radius, typography};
export type Theme = typeof theme;
