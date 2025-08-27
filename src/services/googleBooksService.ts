import { GoogleBooksResponse, Book } from '../types/book';

const GOOGLE_BOOKS_API_URL = 'https://www.googleapis.com/books/v1/volumes';

export class GoogleBooksService {
  static async searchBooks(query: string, maxResults: number = 20): Promise<Book[]> {
    try {
      const response = await fetch(
        `${GOOGLE_BOOKS_API_URL}?q=${encodeURIComponent(query)}&maxResults=${maxResults}&printType=books`
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data: GoogleBooksResponse = await response.json();
      
      if (!data.items) {
        return [];
      }
      
      return data.items.map(item => ({
        ...item.volumeInfo,
        id: item.id
      }));
    } catch (error) {
      console.error('Error searching books:', error);
      throw new Error('Error al buscar libros. Verifica tu conexión a internet.');
    }
  }

  static async getBookById(bookId: string): Promise<Book | null> {
    try {
      const response = await fetch(`${GOOGLE_BOOKS_API_URL}/${bookId}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      return {
        ...data.volumeInfo,
        id: data.id
      };
    } catch (error) {
      console.error('Error fetching book details:', error);
      return null;
    }
  }
}
