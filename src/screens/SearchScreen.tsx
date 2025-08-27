import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  SafeAreaView,
  Alert,
  StatusBar,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { GoogleBooksService } from '../services/googleBooksService';
import { Book } from '../types/book';
import { RootStackParamList } from '../types/navigation';
import { BookCard } from '../components/BookCard';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { useTheme } from '../hooks/useTheme';

type SearchScreenProps = NativeStackScreenProps<RootStackParamList, 'Search'>;

export const SearchScreen: React.FC<SearchScreenProps> = ({ navigation }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const insets = useSafeAreaInsets();
  const { colors, isDark } = useTheme();

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      Alert.alert('Error', 'Por favor ingresa un término de búsqueda');
      return;
    }

    setIsLoading(true);
    setHasSearched(true);

    try {
      const results = await GoogleBooksService.searchBooks(searchQuery);
      setBooks(results);
    } catch (error) {
      Alert.alert('Error', error instanceof Error ? error.message : 'Error al buscar libros');
      setBooks([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBookPress = (book: Book) => {
    navigation.navigate('BookDetail', { book });
  };

  const renderEmptyState = () => {
    if (isLoading) {
      return <LoadingSpinner message="Buscando libros..." />;
    }

    if (hasSearched && books.length === 0) {
      return (
        <View style={[styles.emptyState, { backgroundColor: colors.background }]}>
          <Ionicons name="search-outline" size={64} color={colors.textMuted} />
          <Text style={[styles.emptyStateText, { color: colors.textSecondary }]}>
            No se encontraron libros para "{searchQuery}"
          </Text>
          <Text style={[styles.emptyStateSubtext, { color: colors.textMuted }]}>
            Intenta con diferentes palabras clave
          </Text>
        </View>
      );
    }

    return (
      <View style={[styles.emptyState, { backgroundColor: colors.background }]}>
        <Ionicons name="library-outline" size={64} color={colors.textMuted} />
        <Text style={[styles.emptyStateText, { color: colors.textSecondary }]}>
          Descubre nuevos libros
        </Text>
        <Text style={[styles.emptyStateSubtext, { color: colors.textMuted }]}>
          Busca por título, autor o palabra clave
        </Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background, paddingBottom: Platform.OS === 'android' ? 85 : insets.bottom + 60 }]}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} backgroundColor={colors.statusBar} />
      
      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <Text style={[styles.title, { color: colors.text }]}>Buscador de Libros</Text>
        
        <View style={styles.searchContainer}>
          <View style={[styles.inputContainer, { backgroundColor: colors.inputBackground }]}>
            <Ionicons name="search-outline" size={20} color={colors.textSecondary} style={styles.searchIcon} />
            <TextInput
              style={[styles.searchInput, { color: colors.text }]}
              placeholder="Buscar libros..."
              placeholderTextColor={colors.textMuted}
              value={searchQuery}
              onChangeText={setSearchQuery}
              onSubmitEditing={handleSearch}
              returnKeyType="search"
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity
                onPress={() => setSearchQuery('')}
                style={styles.clearButton}
              >
                <Ionicons name="close-circle" size={20} color={colors.textSecondary} />
              </TouchableOpacity>
            )}
          </View>
          
          <TouchableOpacity
            style={[styles.searchButton, { backgroundColor: isLoading ? colors.textMuted : colors.primary }]}
            onPress={handleSearch}
            disabled={isLoading}
          >
            <Ionicons name="search" size={20} color="#fff" />
          </TouchableOpacity>
        </View>
      </View>

      <FlatList
        data={books}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <BookCard book={item} onPress={() => handleBookPress(item)} />
        )}
        ListEmptyComponent={renderEmptyState}
        contentContainerStyle={books.length === 0 ? styles.emptyContainer : styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 20,
    borderBottomWidth: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 16,
    textAlign: 'center',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  inputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 48,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  clearButton: {
    padding: 4,
  },
  searchButton: {
    borderRadius: 12,
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContainer: {
    paddingTop: 8,
    paddingBottom: 20,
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
  },
  emptyStateSubtext: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
  },
});
