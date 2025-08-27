import { useState, useCallback } from 'react';
import { databaseService } from '../services/databaseService';
import { Book, FavoriteBook } from '../types/book';

export const useFavorites = () => {
  const [favorites, setFavorites] = useState<FavoriteBook[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const loadFavorites = useCallback(async () => {
    setIsLoading(true);
    try {
      const favoriteBooks = await databaseService.getFavorites();
      setFavorites(favoriteBooks);
      return favoriteBooks;
    } catch (error) {
      console.error('Error loading favorites:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const addToFavorites = useCallback(async (book: Book) => {
    try {
      await databaseService.addToFavorites(book);
      await loadFavorites(); // Reload to get updated list
      return true;
    } catch (error) {
      console.error('Error adding to favorites:', error);
      throw error;
    }
  }, [loadFavorites]);

  const removeFromFavorites = useCallback(async (bookId: string) => {
    try {
      await databaseService.removeFromFavorites(bookId);
      await loadFavorites(); // Reload to get updated list
      return true;
    } catch (error) {
      console.error('Error removing from favorites:', error);
      throw error;
    }
  }, [loadFavorites]);

  const isFavorite = useCallback(async (bookId: string): Promise<boolean> => {
    try {
      return await databaseService.isFavorite(bookId);
    } catch (error) {
      console.error('Error checking favorite status:', error);
      return false;
    }
  }, []);

  const toggleFavorite = useCallback(async (book: Book, currentIsFavorite: boolean) => {
    if (currentIsFavorite) {
      await removeFromFavorites(book.id);
      return false;
    } else {
      await addToFavorites(book);
      return true;
    }
  }, [addToFavorites, removeFromFavorites]);

  return {
    favorites,
    isLoading,
    loadFavorites,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
    toggleFavorite,
  };
};
