import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Dimensions } from 'react-native';

export const useScreenDimensions = () => {
  const insets = useSafeAreaInsets();
  const { width, height } = Dimensions.get('window');
  
  const TAB_BAR_HEIGHT = 95;
  
  return {
    width,
    height,
    safeAreaTop: insets.top,
    safeAreaBottom: Math.max(insets.bottom, 20), // Mínimo 20 para dispositivos sin notch
    tabBarHeight: TAB_BAR_HEIGHT,
    contentHeight: height - insets.top - TAB_BAR_HEIGHT,
  };
};
