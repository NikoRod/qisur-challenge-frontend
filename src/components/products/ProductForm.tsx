import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronDown } from "lucide-react";
import ImageUploader from "./ImageUploader";
import { productSchema, type ProductFormData } from "../../schemas/productSchema";
import { useCategories } from "../../hooks/useCategories";

interface ProductFormProps {
  initialValues?: ProductFormData;
  onSubmit: (data: ProductFormData) => void;
  isSubmitting?: boolean;
}

const ProductForm: React.FC<ProductFormProps> = ({ initialValues, onSubmit, isSubmitting }) => {
  const { categories } = useCategories();
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: initialValues || {
      name: "",
      price: 0,
      stock: 0,
      categoryId: "",
      image: "",
    },
  });

  const [imagePreview, setImagePreview] = useState<string | undefined>(initialValues?.image);

  const handleImageChange = (url: string) => {
    setImagePreview(url);
    setValue("image", url);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3 sm:gap-4">
      <div>
        <label className="block mb-1 text-sm sm:text-base text-gray-900 dark:text-gray-100">Nombre</label>
        <input
          {...register("name")}
          className="w-full border rounded-lg px-3 py-2 text-sm sm:text-base dark:bg-gray-800 dark:text-white"
        />
        {errors.name && <p className="text-red-500 text-xs sm:text-sm">{errors.name.message}</p>}
      </div>

      <div>
        <label className="block mb-1 text-sm sm:text-base text-gray-900 dark:text-gray-100">Precio</label>
        <input
          type="number"
          {...register("price", { valueAsNumber: true })}
          className="w-full border rounded-lg px-3 py-2 text-sm sm:text-base dark:bg-gray-800 dark:text-white"
        />
        {errors.price && <p className="text-red-500 text-xs sm:text-sm">{errors.price.message}</p>}
      </div>

      <div>
        <label className="block mb-1 text-sm sm:text-base text-gray-900 dark:text-gray-100">Stock</label>
        <input
          type="number"
          {...register("stock", { valueAsNumber: true })}
          className="w-full border rounded-lg px-3 py-2 text-sm sm:text-base dark:bg-gray-800 dark:text-white"
        />
        {errors.stock && <p className="text-red-500 text-xs sm:text-sm">{errors.stock.message}</p>}
      </div>

      <div className="relative w-full">
        <label className="block mb-1 text-sm sm:text-base text-gray-900 dark:text-gray-100">
          Categoría
        </label>
        <div className="relative">
          <select
            {...register("categoryId")}
            className="appearance-none w-full border rounded-lg px-3 py-2 pr-10 text-sm sm:text-base dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option className="text-gray-900 dark:text-gray-100" value="">
              Seleccione una categoría
            </option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>

          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
            <ChevronDown />
          </div>

          {errors.categoryId && (
            <p className="text-red-500 text-xs sm:text-sm">{errors.categoryId.message}</p>
          )}
        </div>
      </div>

      <ImageUploader onChange={handleImageChange} initialImage={imagePreview} />

      <button
        type="submit"
        disabled={isSubmitting}
        className="bg-(--color-primary) text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors text-sm sm:text-base"
      >
        {isSubmitting ? "Guardando..." : "Guardar"}
      </button>
    </form>
  );
};

export default ProductForm;
