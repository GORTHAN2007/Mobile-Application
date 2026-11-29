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
  background: '#F8F9FB',
  surface: '#FFFFFF',
  elevated: '#F0F2F5',
  border: '#E2E5EA',
  textPrimary: '#111318',
  textSecondary: '#5A606D',
  textMuted: '#8B919E',
  accent: '#5B6BFF',
  accentMuted: 'rgba(91, 107, 255, 0.12)',
  danger: '#E5484D',
  dangerMuted: 'rgba(229, 72, 77, 0.12)',
  success: '#10B981',
  warning: '#D97706',
  online: '#10B981',
  offline: '#9CA3AF',
  overlay: 'rgba(0, 0, 0, 0.4)',
} as const;

export const colors = darkColors;
export type Colors = { [K in keyof typeof darkColors]: string };
