import type { Product } from "../types/product";
import type { Category } from "../types/category";

export type Action =
  | { type: "SET_PRODUCTS"; payload: Product[] }
  | { type: "SET_CATEGORIES"; payload: Category[] }
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_ERROR"; payload: string | null };

export const setProducts = (products: Product[]): Action => ({
  type: "SET_PRODUCTS",
  payload: products,
});

export const setCategories = (categories: Category[]): Action => ({
  type: "SET_CATEGORIES",
  payload: categories,
});

export const setLoading = (value: boolean): Action => ({
  type: "SET_LOADING",
  payload: value,
});

export const setError = (error: string | null): Action => ({
  type: "SET_ERROR",
  payload: error,
});
