import React from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { Platform } from 'react-native';

import { SearchScreen } from '../screens/SearchScreen';
import { BookDetailScreen } from '../screens/BookDetailScreen';
import { FavoritesScreen } from '../screens/FavoritesScreen';
import { RootStackParamList, TabParamList } from '../types/navigation';
import { useTheme } from '../hooks/useTheme';

const Tab = createBottomTabNavigator<TabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

// Stack Navigator para la búsqueda y detalles
const SearchStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Search" component={SearchScreen} />
    <Stack.Screen name="BookDetail" component={BookDetailScreen} />
  </Stack.Navigator>
);

// Stack Navigator para favoritos y detalles
const FavoritesStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Favorites" component={FavoritesScreen} />
    <Stack.Screen name="BookDetail" component={BookDetailScreen} />
  </Stack.Navigator>
);

// Tab Navigator principal
const TabNavigator = () => {
  const { colors, isDark } = useTheme();
  
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap;

          if (route.name === 'SearchTab') {
            iconName = focused ? 'search' : 'search-outline';
          } else if (route.name === 'FavoritesTab') {
            iconName = focused ? 'heart' : 'heart-outline';
          } else {
            iconName = 'help-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.tabBar,
          borderTopWidth: 1,
          borderTopColor: colors.border,
          paddingBottom: Platform.OS === 'android' ? 25 : 5,
          paddingTop: 1,
          height: Platform.OS === 'android' ? 95 : 60,
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          elevation: 60,
          shadowColor: colors.shadow,
          shadowOffset: {
            width: 0,
            height: -2,
          },
          shadowOpacity: isDark ? 0.3 : 0.1,
          shadowRadius: 4,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
      })}
    >
      <Tab.Screen 
        name="SearchTab" 
        component={SearchStack}
        options={{ title: 'Buscar' }}
      />
      <Tab.Screen 
        name="FavoritesTab" 
        component={FavoritesStack}
        options={{ title: 'Favoritos' }}
      />
    </Tab.Navigator>
  );
};

export const AppNavigator = () => {
  const { isDark } = useTheme();
  
  const customDarkTheme = {
    ...DarkTheme,
    colors: {
      ...DarkTheme.colors,
      background: '#121212',
      card: '#1e1e1e',
      text: '#ffffff',
      border: '#404040',
      primary: '#5dade2',
    },
  };

  return (
    <NavigationContainer theme={isDark ? customDarkTheme : DefaultTheme}>
      <TabNavigator />
    </NavigationContainer>
  );
};
