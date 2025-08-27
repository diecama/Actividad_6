import { useState, useEffect } from 'react';
import { Appearance, ColorSchemeName } from 'react-native';
import { colors, ColorScheme, Colors } from '../theme/colors';

export const useTheme = () => {
  const [colorScheme, setColorScheme] = useState<ColorScheme>('dark'); // Forzamos modo oscuro
  const [themeColors, setThemeColors] = useState<Colors>(colors.dark);

  useEffect(() => {
    // Siempre usamos tema oscuro
    setThemeColors(colors.dark);
    setColorScheme('dark');
  }, []);

  const toggleTheme = () => {
    const newScheme: ColorScheme = colorScheme === 'light' ? 'dark' : 'light';
    setColorScheme(newScheme);
    setThemeColors(colors[newScheme]);
  };

  return {
    colors: themeColors,
    colorScheme,
    toggleTheme,
    isDark: colorScheme === 'dark',
  };
};
