import { colors, darkColors, lightColors, Colors } from './colors';
import { layout, radius, spacing } from './spacing';
import { typography } from './typography';
import { useThemeStore } from '../store/themeStore';

export function useColors(): Colors {
  const mode = useThemeStore((s) => s.mode);
  return mode === 'light' ? lightColors : darkColors;
}

export const theme = {
  colors,
  spacing,
  radius,
  layout,
  typography,
} as const;

export type Theme = typeof theme;
export { colors, darkColors, lightColors, layout, radius, spacing, typography };
