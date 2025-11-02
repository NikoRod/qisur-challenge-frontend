import type { Product } from "./product";
import type { Category } from "./category";

export type AppState = {
  products: Product[];
  categories: Category[];
  isLoading: boolean;
  error: string | null;
};

export const initialState: AppState = {
  products: [],
  categories: [],
  isLoading: false,
  error: null,
};
