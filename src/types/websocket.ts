import type { Product } from "./product";

export type WebSocketEvent =
  | { type: "PRODUCT_CREATED"; payload: Product }
  | { type: "PRODUCT_UPDATED"; payload: Product }
  | { type: "PRODUCT_DELETED"; payload: string }
  | { type: "PING" }
  | { type: "ERROR"; message: string };
