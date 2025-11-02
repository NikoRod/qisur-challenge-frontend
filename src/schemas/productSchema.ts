import { z } from "zod";

export const productSchema = z.object({
  name: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  price: z
    .number({ error: "Debe ser un número" })
    .min(0, "El precio no puede ser negativo"),
  stock: z
    .number({ error: "Debe ser un número" })
    .min(0, "El stock no puede ser negativo"),
  categoryId: z.string().nonempty("Debe seleccionar una categoría"),
  image: z.string(),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
});

export type ProductFormData = z.infer<typeof productSchema>;
