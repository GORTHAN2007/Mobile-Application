export const darkColors = {
  background: '#0E0F11',
  surface: '#16181C',
  elevated: '#1E2126',
  border: '#2A2D33',
  textPrimary: '#ECEDEF',
  textSecondary: '#8B8F98',
  textMuted: '#5E626B',
  accent: '#6C7CFF',
  accentMuted: 'rgba(108, 124, 255, 0.16)',
  danger: '#FF5C5C',
  dangerMuted: 'rgba(255, 92, 92, 0.16)',
  success: '#34D399',
  warning: '#FBBF24',
  online: '#34D399',
  offline: '#5E626B',
  overlay: 'rgba(0, 0, 0, 0.65)',
} as const;

export const lightColors = {
  background: '#FFFFFF',
  surface: '#FFFFFF',
  elevated: '#F3EEFF',
  border: '#E5E0F5',
  textPrimary: '#000000',
  textSecondary: '#4B4B57',
  textMuted: '#7A7A88',
  accent: '#7C3AED',
  accentMuted: 'rgba(124, 58, 237, 0.12)',
  danger: '#DC2626',
  dangerMuted: 'rgba(220, 38, 38, 0.1)',
  success: '#10B981',
  warning: '#D97706',
  online: '#10B981',
  offline: '#9CA3AF',
  overlay: 'rgba(0, 0, 0, 0.4)',
} as const;

export const colors = darkColors;
export type Colors = { [K in keyof typeof darkColors]: string };
