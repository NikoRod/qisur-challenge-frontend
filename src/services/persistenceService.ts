import type { Product } from "../types/product";
import type { Category } from "../types/category";
import type { WebSocketMessage } from "./websocketSimulator";

const STORAGE_KEYS = {
  PRODUCTS: "qisur_products",
  CATEGORIES: "qisur_categories",
  EVENTS: "qisur_events",
  LAST_SYNC: "qisur_last_sync",
};


export const persistenceService = {
  // Save products in localStorage
  saveProducts(products: Product[]): void {
    try {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
      localStorage.setItem(STORAGE_KEYS.LAST_SYNC, new Date().toISOString());
    } catch (err) {
      console.error("Error guardando productos:", err);
    }
  },

  // Load products from localStorage
  loadProducts(): Product[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
      return stored ? JSON.parse(stored) : [];
    } catch (err) {
      console.error("Error cargando productos:", err);
      return [];
    }
  },

  // Save categories in localStorage
  saveCategories(categories: Category[]): void {
    try {
      localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
    } catch (err) {
      console.error("Error guardando categorías:", err);
    }
  },

  // Load categories from localStorage
  loadCategories(): Category[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.CATEGORIES);
      return stored ? JSON.parse(stored) : [];
    } catch (err) {
      console.error("Error cargando categorías:", err);
      return [];
    }
  },

  // Get last sync timestamp
  getLastSync(): Date | null {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.LAST_SYNC);
      return stored ? new Date(stored) : null;
    } catch (err) {
      console.error("Error obteniendo último sync:", err);
      return null;
    }
  },

  // Save events in localStorage
  saveEvents(events: WebSocketMessage[]): void {
    try {
      localStorage.setItem(STORAGE_KEYS.EVENTS, JSON.stringify(events));
    } catch (err) {
      console.error("Error guardando eventos:", err);
    }
  },

  // Load events from localStorage
  loadEvents(): WebSocketMessage[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.EVENTS);
      return stored ? JSON.parse(stored) : [];
    } catch (err) {
      console.error("Error cargando eventos:", err);
      return [];
    }
  },

  // Clear all storage
  clear(): void {
    try {
      localStorage.removeItem(STORAGE_KEYS.PRODUCTS);
      localStorage.removeItem(STORAGE_KEYS.CATEGORIES);
      localStorage.removeItem(STORAGE_KEYS.EVENTS);
      localStorage.removeItem(STORAGE_KEYS.LAST_SYNC);
    } catch (err) {
      console.error("Error limpiando almacenamiento:", err);
    }
  },
};
