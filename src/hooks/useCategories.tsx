import { useEffect } from "react";
import { v4 as uuid } from "uuid";
import { useAppState } from "../context/AppStateContext";
import type { Category, CategoryFormData } from "../schemas/categorySchema";
import { mockCategories } from "../services/mockData";

export function useCategories() {
  const { state, dispatch } = useAppState();

  useEffect(() => {
    // Only load if there are no categories (to avoid duplicates)
    if (state.categories.length === 0) {
      dispatch({ type: "SET_LOADING", payload: true });

      // Simulate fetch with mock
      setTimeout(() => {
        dispatch({ type: "SET_CATEGORIES", payload: mockCategories });
        dispatch({ type: "SET_LOADING", payload: false });
      }, 500);
    }
  }, [dispatch, state.categories.length]);

  const createCategory = (category: CategoryFormData) => {
    const timestamp = new Date().toISOString();
    const newCategory: Category = {
      ...category,
      id: uuid(),
      createdAt: timestamp,
      updatedAt: timestamp,
    };
    dispatch({ type: "SET_CATEGORIES", payload: [...state.categories, newCategory] });
  };

  const updateCategory = (id: string, updated: CategoryFormData) => {
    dispatch({
      type: "SET_CATEGORIES",
      payload: state.categories.map((c) =>
        c.id === id ? { ...c, ...updated, updatedAt: new Date().toISOString() } : c
      ),
    });
  };

  const deleteCategory = (id: string) => {
    dispatch({
      type: "SET_CATEGORIES",
      payload: state.categories.filter((c) => c.id !== id),
    });
  };

  return {
    categories: state.categories,
    isLoading: state.isLoading,
    error: state.error,
    createCategory,
    updateCategory,
    deleteCategory,
  };
}
