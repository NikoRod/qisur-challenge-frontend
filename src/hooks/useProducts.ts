import { useEffect } from "react";
import { useAppState } from "../context/AppStateContext";
import { mockProducts } from "../services/mockData";
import type { Product } from "../types/product";

export function useProducts() {
  const { state, dispatch } = useAppState();

  useEffect(() => {
    // Only load if there are no products (avoid duplicates)
    if (state.products.length === 0) {
      dispatch({ type: "SET_LOADING", payload: true });

      // Simulate fetch with mock
      setTimeout(() => {
        dispatch({ type: "SET_PRODUCTS", payload: mockProducts });
        dispatch({ type: "SET_LOADING", payload: false });
      }, 500);
    }
  }, [dispatch, state.products.length]);

  const createProduct = (product: Product) => {
    dispatch({ type: "SET_PRODUCTS", payload: [...state.products, product] });
  };

  const updateProduct = (id: string, updated: Product) => {
    dispatch({
      type: "SET_PRODUCTS",
      payload: state.products.map((p) => (p.id === id ? updated : p)),
    });
  };

  const deleteProduct = (id: string) => {
    dispatch({
      type: "SET_PRODUCTS",
      payload: state.products.filter((p) => p.id !== id),
    });
  };

  return {
    products: state.products,
    isLoading: state.isLoading,
    error: state.error,
    createProduct,
    updateProduct,
    deleteProduct,
  };
}
