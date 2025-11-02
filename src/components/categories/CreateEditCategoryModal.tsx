import { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { CategoryFormData } from "../../schemas/categorySchema";
import { categorySchema } from "../../schemas/categorySchema";
import { cn } from "../../utils/cn";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: CategoryFormData) => void;
  initialValues?: CategoryFormData & { id?: string };
}

const CreateEditCategoryModal: React.FC<Props> = ({
  isOpen,
  onClose,
  onSave,
  initialValues,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<CategoryFormData>({
    resolver: zodResolver(categorySchema),
    defaultValues: initialValues || { name: "" },
  });

  useEffect(() => {
    reset(initialValues || { name: "" });
  }, [initialValues, reset]);

  const submit = (data: CategoryFormData) => {
    onSave(data);
    reset();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-white dark:bg-gray-900 rounded-2xl shadow-xl p-6 w-96 max-w-[90%]"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
          >
            <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              {initialValues ? "Editar Categoría" : "Crear Categoría"}
            </h2>

            <form onSubmit={handleSubmit(submit)} className="flex flex-col gap-4">
              <div>
                <label className="block text-gray-900 dark:text-gray-100 mb-2">
                  Nombre
                </label>
                <input
                  {...register("name")}
                  type="text"
                  className={cn(
                    "w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500",
                    errors.name
                      ? "border-red-500"
                      : "border-gray-300 dark:border-gray-700",
                    "bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                  )}
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-2">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition"
                >
                  Guardar
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CreateEditCategoryModal;
