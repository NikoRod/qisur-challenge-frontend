import React, { useState, useMemo } from "react";
import toast from "react-hot-toast";
import ConfirmModal from "../../components/UI/ConfirmModal";
import { useCategories } from "../../hooks/useCategories";
import CreateEditCategoryModal from "./CreateEditCategoryModal";

const CategoryList: React.FC = () => {
  const { categories, isLoading, createCategory, updateCategory, deleteCategory } = useCategories();
  const [search, setSearch] = useState<string>("");
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [editingCategory, setEditingCategory] = useState<{ id?: string; name: string } | null>(null);
  const [categoryToDelete, setCategoryToDelete] = useState<string | null>(null);

  const handleCreateClick = () => {
    setEditingCategory(null);
    setModalOpen(true);
  };

  const handleEditClick = (category: { id: string; name: string }) => {
    setEditingCategory(category);
    setModalOpen(true);
  };

  const handleSave = (data: { name: string }) => {
    if (editingCategory?.id) {
      updateCategory(editingCategory.id, data);
      toast.success("Categoría actualizada correctamente");
    } else {
      createCategory(data);
      toast.success("Categoría creada correctamente");
    }
    setModalOpen(false);
  };

  const handleDelete = (id: string) => setCategoryToDelete(id);
  const confirmDelete = () => {
    if (categoryToDelete) {
      deleteCategory(categoryToDelete);
      toast.success("Categoría eliminada correctamente");
      setCategoryToDelete(null);
    }
  };
  const cancelDelete = () => setCategoryToDelete(null);

  const filteredCategories = useMemo(
    () => categories.filter((c) => c.name.toLowerCase().includes(search.toLowerCase())),
    [categories, search]
  );

  if (isLoading) return <p>Cargando categorías...</p>;

  return (
    <div>
      <div className="mb-4 flex flex-col sm:flex-row gap-2 sm:gap-4 justify-between items-start sm:items-center">
        <input
          type="text"
          placeholder="Buscar categoría..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input-primary w-full sm:w-1/2 px-4 py-2 border rounded"
        />
        <button onClick={handleCreateClick} className="btn-primary w-full sm:w-auto">
          Crear Categoría
        </button>
      </div>

      {filteredCategories.length === 0 ? (
        <p>No se encontraron categorías.</p>
      ) : (
        <ul className="divide-y divide-gray-200 dark:divide-gray-700">
          {filteredCategories.map((c) => (
            <li key={c.id} className="flex flex-col sm:flex-row justify-between items-start sm:items-center py-2 gap-2 sm:gap-0">
              <span className="text-sm sm:text-base">{c.name}</span>
              <div className="flex gap-2 w-full sm:w-auto">
                <button onClick={() => handleEditClick(c)} className="btn-edit flex-1 sm:flex-none">
                  Editar
                </button>
                <button onClick={() => handleDelete(c.id)} className="btn-delete flex-1 sm:flex-none">
                  Eliminar
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* Modal CRUD */}
      <CreateEditCategoryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialValues={editingCategory || undefined}
        onSave={handleSave}
      />

      {/* Modal Confirmación */}
      <ConfirmModal
        isOpen={!!categoryToDelete}
        title="Confirmar eliminación"
        message="¿Estás seguro de que querés eliminar esta categoría? Esta acción no se puede deshacer."
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />
    </div>
  );
};

export default CategoryList;
