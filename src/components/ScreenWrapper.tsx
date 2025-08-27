import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface ScreenWrapperProps {
  children: React.ReactNode;
  style?: any;
}

export const ScreenWrapper: React.FC<ScreenWrapperProps> = ({ children, style }) => {
  const insets = useSafeAreaInsets();
  
  // Calculamos el padding bottom basado en la plataforma y los insets
  const bottomPadding = Platform.OS === 'android' 
    ? Math.max(85, insets.bottom + 60) // 85px mínimo para Android o más si hay notch
    : insets.bottom + 60; // iOS usa los insets + altura del tab

  return (
    <View style={[styles.container, { paddingBottom: bottomPadding }, style]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
