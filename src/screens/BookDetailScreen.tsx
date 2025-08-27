import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Alert,
  StatusBar,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Book } from '../types/book';
import { RootStackParamList } from '../types/navigation';
import { databaseService } from '../services/databaseService';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { useTheme } from '../hooks/useTheme';

const { width } = Dimensions.get('window');

type BookDetailScreenProps = NativeStackScreenProps<RootStackParamList, 'BookDetail'>;

export const BookDetailScreen: React.FC<BookDetailScreenProps> = ({ route, navigation }) => {
  const { book } = route.params;
  const [isFavorite, setIsFavorite] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdatingFavorite, setIsUpdatingFavorite] = useState(false);
  const { colors, isDark } = useTheme();

  useEffect(() => {
    checkIfFavorite();
  }, []);

  const checkIfFavorite = async () => {
    try {
      const favorite = await databaseService.isFavorite(book.id);
      setIsFavorite(favorite);
    } catch (error) {
      console.error('Error checking favorite status:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleFavorite = async () => {
    setIsUpdatingFavorite(true);
    
    try {
      if (isFavorite) {
        await databaseService.removeFromFavorites(book.id);
        setIsFavorite(false);
        Alert.alert('Éxito', 'Libro removido de favoritos');
      } else {
        await databaseService.addToFavorites(book);
        setIsFavorite(true);
        Alert.alert('Éxito', 'Libro agregado a favoritos');
      }
    } catch (error) {
      Alert.alert('Error', error instanceof Error ? error.message : 'Error al actualizar favoritos');
    } finally {
      setIsUpdatingFavorite(false);
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'Fecha no disponible';
    
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const defaultImage = 'https://via.placeholder.com/300x450/e0e0e0/666666?text=Sin+Imagen';

  if (isLoading) {
    return <LoadingSpinner message="Cargando detalles..." />;
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle="light-content" backgroundColor={colors.card} />
      
      <View style={[styles.header, { backgroundColor: colors.card }]}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        
        <Text style={[styles.headerTitle, { color: colors.text }]}>Detalles del Libro</Text>
        
        <TouchableOpacity
          style={[styles.favoriteButton, isUpdatingFavorite && styles.favoriteButtonDisabled]}
          onPress={toggleFavorite}
          disabled={isUpdatingFavorite}
        >
          <Ionicons 
            name={isFavorite ? "heart" : "heart-outline"} 
            size={24} 
            color={isFavorite ? colors.secondary : colors.text} 
          />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={[styles.imageSection, { backgroundColor: colors.surface }]}>
          <Image
            source={{ uri: book.imageLinks?.thumbnail || defaultImage }}
            style={styles.bookImage}
            resizeMode="cover"
          />
          
          <View style={styles.basicInfo}>
            <Text style={[styles.title, { color: colors.text }]}>{book.title}</Text>
            <Text style={[styles.authors, { color: colors.textSecondary }]}>
              {book.authors ? book.authors.join(', ') : 'Autor desconocido'}
            </Text>
            
            {book.averageRating && (
              <View style={styles.ratingContainer}>
                <Ionicons name="star" size={16} color={colors.warning} />
                <Text style={[styles.rating, { color: colors.textSecondary }]}>
                  {book.averageRating.toFixed(1)} ({book.ratingsCount || 0} reseñas)
                </Text>
              </View>
            )}
          </View>
        </View>

        <View style={[styles.detailsSection, { backgroundColor: colors.background }]}>
          <View style={styles.infoGrid}>
            {book.publisher && (
              <View style={[styles.infoItem, { backgroundColor: colors.surface, borderLeftColor: colors.primary }]}>
                <Text style={[styles.infoLabel, { color: colors.textMuted }]}>Editorial</Text>
                <Text style={[styles.infoValue, { color: colors.text }]}>{book.publisher}</Text>
              </View>
            )}
            
            <View style={[styles.infoItem, { backgroundColor: colors.surface, borderLeftColor: colors.primary }]}>
              <Text style={[styles.infoLabel, { color: colors.textMuted }]}>Fecha de Publicación</Text>
              <Text style={[styles.infoValue, { color: colors.text }]}>{formatDate(book.publishedDate)}</Text>
            </View>
            
            {book.pageCount && (
              <View style={[styles.infoItem, { backgroundColor: colors.surface, borderLeftColor: colors.primary }]}>
                <Text style={[styles.infoLabel, { color: colors.textMuted }]}>Páginas</Text>
                <Text style={[styles.infoValue, { color: colors.text }]}>{book.pageCount}</Text>
              </View>
            )}
            
            {book.language && (
              <View style={[styles.infoItem, { backgroundColor: colors.surface, borderLeftColor: colors.primary }]}>
                <Text style={[styles.infoLabel, { color: colors.textMuted }]}>Idioma</Text>
                <Text style={[styles.infoValue, { color: colors.text }]}>
                  {book.language === 'es' ? 'Español' : 
                   book.language === 'en' ? 'Inglés' : 
                   book.language.toUpperCase()}
                </Text>
              </View>
            )}
          </View>

          {book.categories && book.categories.length > 0 && (
            <View style={styles.categoriesSection}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Categorías</Text>
              <View style={styles.categoriesContainer}>
                {book.categories.map((category, index) => (
                  <View key={index} style={[styles.categoryTag, { backgroundColor: colors.primary }]}>
                    <Text style={styles.categoryText}>{category}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {book.description && (
            <View style={styles.descriptionSection}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Descripción</Text>
              <Text style={[styles.description, { color: colors.textSecondary }]}>
                {book.description.replace(/<[^>]*>/g, '')}
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    elevation: 4,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    marginHorizontal: 16,
  },
  favoriteButton: {
    padding: 8,
  },
  favoriteButtonDisabled: {
    opacity: 0.5,
  },
  content: {
    flex: 1,
  },
  imageSection: {
    paddingVertical: 32,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  bookImage: {
    width: width * 0.4,
    height: width * 0.6,
    borderRadius: 12,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  basicInfo: {
    alignItems: 'center',
    maxWidth: width * 0.9,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 8,
    lineHeight: 32,
  },
  authors: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 12,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rating: {
    fontSize: 14,
    fontWeight: '500',
  },
  detailsSection: {
    padding: 20,
  },
  infoGrid: {
    gap: 16,
    marginBottom: 24,
  },
  infoItem: {
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
  },
  infoLabel: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '500',
  },
  categoriesSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 12,
  },
  categoriesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryTag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  categoryText: {
    fontSize: 12,
    color: '#fff',
    fontWeight: '500',
  },
  descriptionSection: {
    marginBottom: 20,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'justify',
  },
});
