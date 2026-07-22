export interface ThemeColors {
  background: string;
  backgroundSecondary: string;
  surface: string;
  border: string;
  ink: string;
  textSecondary: string;
  textMuted: string;
  primary: string;
  primaryMuted: string;
  success: string;
  successMuted: string;
  warning: string;
  warningMuted: string;
  onPrimary: string;
  statusBar: 'light' | 'dark';
}

export const lightColors: ThemeColors = {
  background: '#F7F4F2',
  backgroundSecondary: '#EFEBE8',
  surface: '#FFFFFF',
  border: 'rgba(15,17,23,0.10)',
  ink: '#1A1A1F',
  textSecondary: 'rgba(26,26,31,0.65)',
  textMuted: 'rgba(26,26,31,0.40)',
  primary: '#D48BA8',
  primaryMuted: 'rgba(212,139,168,0.15)',
  success: '#5BA882',
  successMuted: 'rgba(91,168,130,0.15)',
  warning: '#D4A054',
  warningMuted: 'rgba(212,160,84,0.18)',
  onPrimary: '#1A1A1F',
  statusBar: 'dark',
};

export const darkColors: ThemeColors = {
  background: '#1C1C22',
  backgroundSecondary: '#24242C',
  surface: '#2A2A33',
  border: 'rgba(255,255,255,0.08)',
  ink: '#F2F0ED',
  textSecondary: 'rgba(242,240,237,0.65)',
  textMuted: 'rgba(242,240,237,0.40)',
  primary: '#C97A9A',
  primaryMuted: 'rgba(201,122,154,0.18)',
  success: '#6BB896',
  successMuted: 'rgba(107,184,150,0.18)',
  warning: '#E0B060',
  warningMuted: 'rgba(224,176,96,0.18)',
  onPrimary: '#1A1A1F',
  statusBar: 'light',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  pill: 999,
} as const;

export const typography = {
  title: 22,
  body: 16,
  caption: 13,
  stat: 20,
} as const;
