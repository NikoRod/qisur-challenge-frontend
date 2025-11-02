export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  categoryId: string;
  image: string;
  createdAt: string;
  updatedAt: string;
}

export type SortKey = "name" | "price" | "stock";
export type SortDirection = "asc" | "desc";

export interface SortConfig {
  key: SortKey;
  direction: SortDirection;
}