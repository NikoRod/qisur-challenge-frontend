import { useEffect, useState, useCallback } from "react";
import { useAppState } from "../context/AppStateContext";
import { persistenceService } from "../services/persistenceService";
import { wsSimulator, type WebSocketMessage } from "../services/websocketSimulator";
import type { Product } from "../types/product";

interface DashboardMetrics {
  totalProducts: number;
  totalCategories: number;
  totalStock: number;
  averagePrice: number;
  lowStockProducts: number;
  recentEvents: WebSocketMessage[];
}

export function useDashboardSync() {
  const { state } = useAppState();
  const [metrics, setMetrics] = useState<DashboardMetrics>({
    totalProducts: 0,
    totalCategories: 0,
    totalStock: 0,
    averagePrice: 0,
    lowStockProducts: 0,
    recentEvents: [],
  });

  // Calculate metrics based on current state
  const calculateMetrics = useCallback((products: Product[]) => {
    const totalStock = products.reduce((sum, p) => sum + p.stock, 0);
    const totalPrice = products.reduce((sum, p) => sum + p.price, 0);
    const averagePrice = products.length > 0 ? totalPrice / products.length : 0;
    const lowStockProducts = products.filter((p) => p.stock < 10).length;

    return {
      totalProducts: products.length,
      totalCategories: state.categories.length,
      totalStock,
      averagePrice,
      lowStockProducts,
      recentEvents: metrics.recentEvents,
    };
  }, [state.categories.length, metrics.recentEvents]);

  // Update metrics when products change
  useEffect(() => {
    const newMetrics = calculateMetrics(state.products);
    setMetrics(newMetrics);

    // Persist changes
    persistenceService.saveProducts(state.products);
    persistenceService.saveCategories(state.categories);
  }, [state.products, state.categories, calculateMetrics]);

  // Track WebSocket events and persist them
  useEffect(() => {
    const handleWebSocketEvent = (message: WebSocketMessage) => {
      setMetrics((prev) => {
        const updatedEvents = [message, ...prev.recentEvents].slice(0, 20);
        // Save events in localStorage
        persistenceService.saveEvents(updatedEvents);
        return {
          ...prev,
          recentEvents: updatedEvents,
        };
      });
    };

    wsSimulator.on("message", handleWebSocketEvent);

    return () => {
      wsSimulator.off("message", handleWebSocketEvent);
    };
  }, []);

  // Load persisted events on mount
  useEffect(() => {
    const savedEvents = persistenceService.loadEvents();
    if (savedEvents.length > 0) {
      setMetrics((prev) => ({
        ...prev,
        recentEvents: savedEvents,
      }));
    }
  }, []);

  return {
    metrics,
    products: state.products,
    categories: state.categories,
  };
}
