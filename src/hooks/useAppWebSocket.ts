import { useEffect, useRef, useState } from "react";
import { useAppState } from "../context/AppStateContext";
import type { WebSocketEvent } from "../types/websocket";

export function useAppWebSocket(url: string) {
  const { state, dispatch } = useAppState();
  const wsRef = useRef<WebSocket | null>(null);
  const [shouldReconnect, setShouldReconnect] = useState<boolean>(true);

  useEffect(() => {
    let ws: WebSocket | null = null;

    try {
      if (!shouldReconnect) return;

      ws = new WebSocket(url);
      wsRef.current = ws;

      ws.onopen = () => {
        ws?.send(JSON.stringify({ type: "PING" }));
      };

      ws.onmessage = (event) => {
        try {
          const data: WebSocketEvent = JSON.parse(event.data);

          switch (data.type) {
            case "PRODUCT_CREATED":
              dispatch({
                type: "SET_PRODUCTS",
                payload: [...state.products, data.payload],
              });
              break;

            case "PRODUCT_UPDATED":
              dispatch({
                type: "SET_PRODUCTS",
                payload: state.products.map((p) =>
                  p.id === data.payload.id ? data.payload : p
                ),
              });
              break;

            case "PRODUCT_DELETED":
              dispatch({
                type: "SET_PRODUCTS",
                payload: state.products.filter((p) => p.id !== data.payload),
              });
              break;

            case "ERROR":
              console.error("Error WS:", data.message);
              break;
          }
        } catch (err) {
          console.error("Error al parsear mensaje WS:", err);
        }
      };

      ws.onclose = () => {
        console.warn("Desconectado. Reintentando en 3s...");
        setTimeout(() => {
          if (shouldReconnect) setShouldReconnect(true);
        }, 3000);
      };

      ws.onerror = (err) => {
        console.error("Error al conectar WebSocket:", err);
        ws?.close();
      };
    } catch (err) {
      console.error("Error al conectar WebSocket:", err);
    }

    return () => {
      ws?.close();
    };
  }, [url, shouldReconnect, state.products, dispatch]);
}
