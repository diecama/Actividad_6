import * as SQLite from 'expo-sqlite';
import { FavoriteBook, Book } from '../types/book';

class DatabaseService {
  private db: SQLite.SQLiteDatabase | null = null;

  async initializeDatabase(): Promise<void> {
    try {
      this.db = await SQLite.openDatabaseAsync('favorites.db');
      
      await this.db.execAsync(`
        CREATE TABLE IF NOT EXISTS favorites (
          id TEXT PRIMARY KEY,
          title TEXT NOT NULL,
          authors TEXT,
          description TEXT,
          publishedDate TEXT,
          thumbnail TEXT,
          pageCount INTEGER,
          language TEXT,
          categories TEXT,
          averageRating REAL,
          ratingsCount INTEGER,
          publisher TEXT,
          dateAdded TEXT NOT NULL
        );
      `);
    } catch (error) {
      console.error('Error initializing database:', error);
      throw new Error('Error al inicializar la base de datos');
    }
  }

  async addToFavorites(book: Book): Promise<void> {
    if (!this.db) {
      throw new Error('Database not initialized');
    }

    try {
      const dateAdded = new Date().toISOString();
      
      await this.db.runAsync(
        `INSERT OR REPLACE INTO favorites 
         (id, title, authors, description, publishedDate, thumbnail, pageCount, language, categories, averageRating, ratingsCount, publisher, dateAdded)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          book.id,
          book.title,
          book.authors ? JSON.stringify(book.authors) : null,
          book.description || null,
          book.publishedDate || null,
          book.imageLinks?.thumbnail || null,
          book.pageCount || null,
          book.language || null,
          book.categories ? JSON.stringify(book.categories) : null,
          book.averageRating || null,
          book.ratingsCount || null,
          book.publisher || null,
          dateAdded
        ]
      );
    } catch (error) {
      console.error('Error adding book to favorites:', error);
      throw new Error('Error al agregar libro a favoritos');
    }
  }

  async removeFromFavorites(bookId: string): Promise<void> {
    if (!this.db) {
      throw new Error('Database not initialized');
    }

    try {
      await this.db.runAsync('DELETE FROM favorites WHERE id = ?', [bookId]);
    } catch (error) {
      console.error('Error removing book from favorites:', error);
      throw new Error('Error al remover libro de favoritos');
    }
  }

  async getFavorites(): Promise<FavoriteBook[]> {
    if (!this.db) {
      throw new Error('Database not initialized');
    }

    try {
      const result = await this.db.getAllAsync('SELECT * FROM favorites ORDER BY dateAdded DESC');
      
      return result.map((row: any) => ({
        id: row.id,
        title: row.title,
        authors: row.authors ? JSON.parse(row.authors) : undefined,
        description: row.description,
        publishedDate: row.publishedDate,
        imageLinks: row.thumbnail ? { thumbnail: row.thumbnail } : undefined,
        pageCount: row.pageCount,
        language: row.language,
        categories: row.categories ? JSON.parse(row.categories) : undefined,
        averageRating: row.averageRating,
        ratingsCount: row.ratingsCount,
        publisher: row.publisher,
        dateAdded: row.dateAdded
      }));
    } catch (error) {
      console.error('Error getting favorites:', error);
      throw new Error('Error al obtener favoritos');
    }
  }

  async isFavorite(bookId: string): Promise<boolean> {
    if (!this.db) {
      throw new Error('Database not initialized');
    }

    try {
      const result = await this.db.getFirstAsync('SELECT id FROM favorites WHERE id = ?', [bookId]);
      return result !== null;
    } catch (error) {
      console.error('Error checking if book is favorite:', error);
      return false;
    }
  }
}

export const databaseService = new DatabaseService();
