// Military Fitness Bootcamp Challenge - Color System
// Semantic tokens for tactical/military aesthetic with strong readability

export const ColorTokens = {
  // Palette A - "Camo Classic" (Light Theme)
  light: {
    primary: '#2E4A3B',
    primaryVariant: {
      600: '#385B48',
      400: '#3F6B53',
    },
    surface: '#E7E2D6',
    surfaceVariant: '#D8D1C2',
    background: '#F4F2EC',
    text: '#17211B',
    textSecondary: '#4B5A50',
    muted: '#8C6D3B',
    accent: '#FF6A00',
    success: '#3E6B4F',
    warning: '#F2A900',
    danger: '#C62828',
    outline: '#4B5A50',
  },

  // Palette B - "Night Ops" (Dark Theme)
  dark: {
    primary: '#2F5D47',
    primaryVariant: {
      600: '#1F3D2F',
      400: '#3F7557',
    },
    surface: '#151C19',
    surfaceVariant: '#1A221F',
    background: '#0D1210',
    text: '#E7EFEA',
    textSecondary: '#6A7B72',
    muted: '#6A7B72',
    accent: '#FF3B30',
    success: '#3DDC84',
    warning: '#FFC233',
    danger: '#FF453A',
    outline: '#2A3A33',
  },
} as const;

export type ColorScheme = keyof typeof ColorTokens;
export type ColorToken = keyof typeof ColorTokens.light;