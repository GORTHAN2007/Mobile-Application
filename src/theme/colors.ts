export const colors = {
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

export type Colors = typeof colors;
