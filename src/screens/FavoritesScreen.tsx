import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  Alert,
  StatusBar,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { FavoriteBook } from '../types/book';
import { RootStackParamList } from '../types/navigation';
import { databaseService } from '../services/databaseService';
import { BookCard } from '../components/BookCard';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { useTheme } from '../hooks/useTheme';

type FavoritesScreenProps = NativeStackScreenProps<RootStackParamList, 'Favorites'>;

export const FavoritesScreen: React.FC<FavoritesScreenProps> = ({ navigation }) => {
  const [favorites, setFavorites] = useState<FavoriteBook[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const insets = useSafeAreaInsets();
  const { colors, isDark } = useTheme();

  useFocusEffect(
    useCallback(() => {
      loadFavorites();
    }, [])
  );

  const loadFavorites = async () => {
    try {
      const favoriteBooks = await databaseService.getFavorites();
      setFavorites(favoriteBooks);
    } catch (error) {
      Alert.alert('Error', 'Error al cargar los favoritos');
      console.error('Error loading favorites:', error);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    loadFavorites();
  };

  const handleBookPress = (book: FavoriteBook) => {
    navigation.navigate('BookDetail', { book });
  };

  const confirmRemoveAll = () => {
    if (favorites.length === 0) return;
    
    Alert.alert(
      'Confirmar',
      '¿Estás seguro de que quieres eliminar todos los favoritos?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Eliminar', style: 'destructive', onPress: removeAllFavorites },
      ]
    );
  };

  const removeAllFavorites = async () => {
    try {
      for (const book of favorites) {
        await databaseService.removeFromFavorites(book.id);
      }
      setFavorites([]);
      Alert.alert('Éxito', 'Todos los favoritos han sido eliminados');
    } catch (error) {
      Alert.alert('Error', 'Error al eliminar los favoritos');
    }
  };

  const renderEmptyState = () => (
    <View style={[styles.emptyState, { backgroundColor: colors.background }]}>
      <Ionicons name="heart-outline" size={64} color={colors.textMuted} />
      <Text style={[styles.emptyStateText, { color: colors.textSecondary }]}>
        No tienes libros favoritos
      </Text>
      <Text style={[styles.emptyStateSubtext, { color: colors.textMuted }]}>
        Los libros que marques como favoritos aparecerán aquí
      </Text>
      <TouchableOpacity
        style={[styles.goToSearchButton, { backgroundColor: colors.primary }]}
        onPress={() => navigation.navigate('SearchTab' as any)}
      >
        <Ionicons name="search" size={20} color="#fff" />
        <Text style={styles.goToSearchText}>Buscar libros</Text>
      </TouchableOpacity>
    </View>
  );

  const renderHeader = () => (
    <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
      <View style={styles.headerContent}>
        <Text style={[styles.title, { color: colors.text }]}>Mis Favoritos</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          {favorites.length} {favorites.length === 1 ? 'libro' : 'libros'}
        </Text>
      </View>
      
      {favorites.length > 0 && (
        <TouchableOpacity
          style={[styles.clearAllButton, { borderColor: colors.error }]}
          onPress={confirmRemoveAll}
        >
          <Ionicons name="trash-outline" size={20} color={colors.error} />
        </TouchableOpacity>
      )}
    </View>
  );

  if (isLoading) {
    return <LoadingSpinner message="Cargando favoritos..." />;
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background, paddingBottom: Platform.OS === 'android' ? 85 : insets.bottom + 60 }]}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} backgroundColor={colors.statusBar} />
      
      {renderHeader()}
      
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <BookCard book={item} onPress={() => handleBookPress(item)} />
        )}
        ListEmptyComponent={renderEmptyState}
        contentContainerStyle={favorites.length === 0 ? styles.emptyContainer : styles.listContainer}
        showsVerticalScrollIndicator={false}
        refreshing={isRefreshing}
        onRefresh={handleRefresh}
        ListHeaderComponent={favorites.length > 0 ? () => (
          <View style={styles.listHeader}>
            <Text style={[styles.listHeaderText, { color: colors.textMuted }]}>
              Desliza hacia abajo para actualizar
            </Text>
          </View>
        ) : null}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerContent: {
    flex: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
  },
  clearAllButton: {
    padding: 12,
    borderRadius: 8,
    backgroundColor: 'transparent',
    borderWidth: 1,
  },
  listContainer: {
    paddingTop: 8,
    paddingBottom: 20,
  },
  listHeader: {
    paddingHorizontal: 20,
    paddingVertical: 8,
  },
  listHeaderText: {
    fontSize: 12,
    textAlign: 'center',
  },
  emptyContainer: {
    flex: 1,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 20,
  },
  goToSearchButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
    gap: 8,
  },
  goToSearchText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});
