import { useEffect } from "react";
import { useAppState } from "../context/AppStateContext";
import { wsSimulator, type WebSocketMessage } from "../services/websocketSimulator";
import type { Product } from "../types/product";

export function useWebSocketSimulator(enabled: boolean = true) {
  const { state, dispatch } = useAppState();

  useEffect(() => {
    if (!enabled) return;

    // WebSocket event handler
    const handleMessage = (message: WebSocketMessage) => {
      switch (message.type) {
        case "PRODUCT_CREATED": {
          const newProduct = message.payload as Product;
          dispatch({
            type: "SET_PRODUCTS",
            payload: [...state.products, newProduct],
          });
          break;
        }

        case "PRODUCT_UPDATED": {
          const updatedProduct = message.payload as Product;
          dispatch({
            type: "SET_PRODUCTS",
            payload: state.products.map((p) =>
              p.id === updatedProduct.id ? updatedProduct : p
            ),
          });
          break;
        }

        case "PRODUCT_DELETED": {
          const productId = message.payload as string;
          dispatch({
            type: "SET_PRODUCTS",
            payload: state.products.filter((p) => p.id !== productId),
          });
          break;
        }

        case "STOCK_ALERT": {
          // Stock alert already updates the product, no additional action needed
          const alertData = message.payload as {
            product: Product;
            threshold: number;
            currentStock: number;
          };
          dispatch({
            type: "SET_PRODUCTS",
            payload: state.products.map((p) =>
              p.id === alertData.product.id ? alertData.product : p
            ),
          });
          break;
        }

        default:
          break;
      }
    };

    // Subscribe to events
    wsSimulator.on("message", handleMessage);

    // Start simulator
    wsSimulator.start(8000); // Event every 8 seconds

    // Cleanup
    return () => {
      wsSimulator.off("message", handleMessage);
      wsSimulator.stop();
    };
  }, [enabled, dispatch, state.products]);
}
