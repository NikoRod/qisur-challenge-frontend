import type { Product } from "../types/product";
import type { Category } from "../types/category";
import { mockProducts, mockCategories } from "./mockData";

export type WebSocketEventType =
  | "PRODUCT_CREATED"
  | "PRODUCT_UPDATED"
  | "PRODUCT_DELETED"
  | "CATEGORY_CREATED"
  | "CATEGORY_UPDATED"
  | "CATEGORY_DELETED"
  | "STOCK_ALERT"
  | "PING";

export interface WebSocketMessage {
  type: WebSocketEventType;
  payload?: Product | Category | string | { product: Product; threshold: number; currentStock: number };
  timestamp: string;
  source: "simulator";
}

// WebSocketSimulator class
// Simulates WebSocket events for demo purposes
export class WebSocketSimulator {
  private listeners: Map<string, Set<(message: WebSocketMessage) => void>> =
    new Map();
  private isRunning = false;
  private intervalId: ReturnType<typeof setInterval> | null = null;
  private products: Product[] = [...mockProducts];
  private categories: Category[] = [...mockCategories];

  // Subscribe to events
  on(event: string, callback: (message: WebSocketMessage) => void): void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)!.add(callback);
  }

  // Unsubscribe from events
  off(event: string, callback: (message: WebSocketMessage) => void): void {
    this.listeners.get(event)?.delete(callback);
  }

  // Emit event to all listeners
  private emit(event: string, message: WebSocketMessage): void {
    this.listeners.get(event)?.forEach((callback) => callback(message));
    this.listeners.get("*")?.forEach((callback) => callback(message));
  }

  // Start simulator
  start(intervalMs: number = 8000): void {
    if (this.isRunning) return;
    this.isRunning = true;

    this.intervalId = setInterval(() => {
      this.generateRandomEvent();
    }, intervalMs);
  }

  // Stop simulator
  stop(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.isRunning = false;
  }

  // Generate random event
  private generateRandomEvent(): void {
    const events = [
      () => this.simulateProductCreated(),
      () => this.simulateProductUpdated(),
      () => this.simulateProductDeleted(),
      () => this.simulateStockAlert(),
    ];

    const randomEvent = events[Math.floor(Math.random() * events.length)];
    randomEvent();
  }

  // Simulate product creation
  simulateProductCreated(): void {
    const newProduct: Product = {
      id: `p${Date.now()}`,
      name: `Producto ${this.generateRandomName()}`,
      price: Math.floor(Math.random() * 1000000) + 50000,
      stock: Math.floor(Math.random() * 100) + 5,
      categoryId: this.categories[Math.floor(Math.random() * this.categories.length)].id,
      image: "/placeholder.png",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.products.push(newProduct);

    const message: WebSocketMessage = {
      type: "PRODUCT_CREATED",
      payload: newProduct,
      timestamp: new Date().toISOString(),
      source: "simulator",
    };

    this.emit("PRODUCT_CREATED", message);
    this.emit("message", message);
  }

  // Simulate product update
  simulateProductUpdated(): void {
    if (this.products.length === 0) return;

    const product = this.products[Math.floor(Math.random() * this.products.length)];
    const updatedProduct: Product = {
      ...product,
      price: Math.floor(Math.random() * 1000000) + 50000,
      stock: Math.floor(Math.random() * 100) + 5,
      updatedAt: new Date().toISOString(),
    };

    const index = this.products.findIndex((p) => p.id === product.id);
    if (index !== -1) {
      this.products[index] = updatedProduct;
    }

    const message: WebSocketMessage = {
      type: "PRODUCT_UPDATED",
      payload: updatedProduct,
      timestamp: new Date().toISOString(),
      source: "simulator",
    };

    this.emit("PRODUCT_UPDATED", message);
    this.emit("message", message);
  }

  // Simulate product deletion
  simulateProductDeleted(): void {
    if (this.products.length === 0) return;

    const product = this.products[Math.floor(Math.random() * this.products.length)];
    const index = this.products.findIndex((p) => p.id === product.id);

    if (index !== -1) {
      this.products.splice(index, 1);
    }

    const message: WebSocketMessage = {
      type: "PRODUCT_DELETED",
      payload: product,
      timestamp: new Date().toISOString(),
      source: "simulator",
    };

    this.emit("PRODUCT_DELETED", message);
    this.emit("message", message);
  }

  // Simulate stock alert
  simulateStockAlert(): void {
    if (this.products.length === 0) return;

    const product = this.products[Math.floor(Math.random() * this.products.length)];
    const lowStock = Math.floor(Math.random() * 10) + 1;

    const updatedProduct: Product = {
      ...product,
      stock: lowStock,
      updatedAt: new Date().toISOString(),
    };

    const index = this.products.findIndex((p) => p.id === product.id);
    if (index !== -1) {
      this.products[index] = updatedProduct;
    }

    const message: WebSocketMessage = {
      type: "STOCK_ALERT",
      payload: {
        product: updatedProduct,
        threshold: 10,
        currentStock: lowStock,
      },
      timestamp: new Date().toISOString(),
      source: "simulator",
    };

    this.emit("STOCK_ALERT", message);
    this.emit("message", message);
  }

  // Get current list of products
  getProducts(): Product[] {
    return [...this.products];
  }

  // Generate random name for products
  private generateRandomName(): string {
    const adjectives = ["Premium", "Deluxe", "Pro", "Ultra", "Elite", "Smart"];
    const nouns = ["Gadget", "Device", "Tool", "System", "Kit", "Bundle"];
    const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
    const noun = nouns[Math.floor(Math.random() * nouns.length)];
    return `${adj} ${noun}`;
  }
}

// Singleton instance
export const wsSimulator = new WebSocketSimulator();
