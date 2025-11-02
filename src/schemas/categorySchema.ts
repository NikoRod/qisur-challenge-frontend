import { z } from "zod";

// Schema for category creation/editing
export const categorySchema = z.object({
  name: z.string().min(2, "El nombre es obligatorio y debe tener al menos 2 caracteres"),
  description: z.string().optional(),
});

export type CategoryFormData = z.infer<typeof categorySchema>;

// Category type
export interface Category {
  id: string;
  name: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}
