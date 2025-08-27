import { Book } from './book';

export type RootStackParamList = {
  Search: undefined;
  BookDetail: { book: Book };
  Favorites: undefined;
};

export type TabParamList = {
  SearchTab: undefined;
  FavoritesTab: undefined;
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
