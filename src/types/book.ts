export interface Book {
  id: string;
  title: string;
  authors?: string[];
  description?: string;
  publishedDate?: string;
  imageLinks?: {
    thumbnail?: string;
    smallThumbnail?: string;
  };
  pageCount?: number;
  language?: string;
  categories?: string[];
  averageRating?: number;
  ratingsCount?: number;
  publisher?: string;
  industryIdentifiers?: {
    type: string;
    identifier: string;
  }[];
}

export interface GoogleBooksResponse {
  items: {
    id: string;
    volumeInfo: Book;
  }[];
  totalItems: number;
}

export interface FavoriteBook extends Book {
  dateAdded: string;
}
