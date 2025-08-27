export const colors = {
  light: {
    primary: '#7C3AED', // morado vibrante
    secondary: '#10B981', // verde esmeralda
    background: '#F3F4F6', // gris claro
    surface: '#FFFFFF',
    card: '#F9FAFB',
    text: '#18181B',
    textSecondary: '#6B7280',
    textMuted: '#A1A1AA',
    border: '#E5E7EB',
    borderLight: '#F1F5F9',
    shadow: '#000000',
    inputBackground: '#E0E7FF', // azul muy claro
    tabBar: '#FFFFFF',
    statusBar: '#F3F4F6',
    success: '#22C55E',
    warning: '#F59E42',
    error: '#EF4444',
    info: '#6366F1',
  },
  dark: {
    primary: '#A78BFA', // morado claro
    secondary: '#34D399', // verde claro
    background: '#18181B', // gris oscuro
    surface: '#23232A',
    card: '#27272A',
    text: '#F3F4F6',
    textSecondary: '#A1A1AA',
    textMuted: '#52525B',
    border: '#27272A',
    borderLight: '#23232A',
    shadow: '#000000',
    inputBackground: '#312E81', // morado oscuro
    tabBar: '#23232A',
    statusBar: '#18181B',
    success: '#4ADE80',
    warning: '#FBBF24',
    error: '#F87171',
    info: '#818CF8',
  },
};

export type ColorScheme = keyof typeof colors;
export type Colors = typeof colors.light;
