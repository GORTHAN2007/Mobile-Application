import { colors } from './colors';
import { layout, radius, spacing } from './spacing';
import { typography } from './typography';

export const theme = {
  colors,
  spacing,
  radius,
  layout,
  typography,
} as const;

export type Theme = typeof theme;
export { colors, layout, radius, spacing, typography };
