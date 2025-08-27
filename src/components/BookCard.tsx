import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { Book } from '../types/book';
import { useTheme } from '../hooks/useTheme';

const { width } = Dimensions.get('window');

interface BookCardProps {
  book: Book;
  onPress: () => void;
}

export const BookCard: React.FC<BookCardProps> = ({ book, onPress }) => {
  const defaultImage = 'https://via.placeholder.com/128x192/e0e0e0/666666?text=Sin+Imagen';
  const { colors } = useTheme();
  
  return (
    <TouchableOpacity style={[styles.card, { backgroundColor: colors.card, shadowColor: colors.shadow }]} onPress={onPress}>
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: book.imageLinks?.thumbnail || defaultImage }}
          style={[styles.image, { backgroundColor: colors.borderLight }]}
          resizeMode="cover"
        />
      </View>
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]} numberOfLines={2}>
          {book.title}
        </Text>
        <Text style={[styles.authors, { color: colors.textSecondary }]} numberOfLines={1}>
          {book.authors ? book.authors.join(', ') : 'Autor desconocido'}
        </Text>
        {book.publishedDate && (
          <Text style={[styles.year, { color: colors.textMuted }]}>
            {new Date(book.publishedDate).getFullYear()}
          </Text>
        )}
        {book.averageRating && (
          <View style={styles.ratingContainer}>
            <Text style={[styles.rating, { color: colors.warning }]}>⭐ {book.averageRating.toFixed(1)}</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  imageContainer: {
    marginRight: 16,
  },
  image: {
    width: 64,
    height: 96,
    borderRadius: 8,
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
    lineHeight: 22,
  },
  authors: {
    fontSize: 14,
    marginBottom: 4,
  },
  year: {
    fontSize: 12,
    marginBottom: 4,
  },
  ratingContainer: {
    alignSelf: 'flex-start',
  },
  rating: {
    fontSize: 12,
    fontWeight: '500',
  },
});
