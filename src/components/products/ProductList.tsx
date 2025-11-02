import { useState, useMemo } from "react";
import { v4 as uuid } from "uuid";
import { Grid, List, ArrowUp, ArrowDown } from "lucide-react";
import toast from "react-hot-toast";

import { useProducts } from "../../hooks/useProducts";
import ProductCard from "./ProductCard";
import ProductFilters from "./ProductFilters";
import Pagination from "./Pagination";
import { usePagination } from "../../hooks/usePagination";
import { cn } from "../../utils/cn";
import type { SortConfig, SortKey, Product } from "../../types/product";
import SortButtons from "./SortButtons";
import CreateEditProductModal from "./CreateEditProductModal";
import type { ProductFormData } from "../../schemas/productSchema";
import ConfirmModal from "../../components/UI/ConfirmModal";
import { ExportButton } from "../../components/common/ExportButton";

const ProductList: React.FC = () => {
  const { products, isLoading, createProduct, updateProduct, deleteProduct } = useProducts();
  const [search, setSearch] = useState<string>("");
  const [category, setCategory] = useState<string>("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortConfig, setSortConfig] = useState<SortConfig | null>(null);

  // Modal CRUD
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [editingProduct, setEditingProduct] = useState<ProductFormData & { id?: string } | null>(null);
  const [productToDelete, setProductToDelete] = useState<string | null>(null);

  // Open Create product modal
  const handleCreateClick = () => {
    setEditingProduct(null);
    setModalOpen(true);
  };

  // Open Edit product modal
  const handleEditClick = (product: ProductFormData & { id: string }) => {
    setEditingProduct(product);
    setModalOpen(true);
  };

  // Save product
  const handleSave = (data: ProductFormData) => {
    const timestamp = new Date().toISOString();

    if (editingProduct && editingProduct.id) {
      // Edit product
      const updatedProduct: Product = {
        ...data,
        id: editingProduct.id,
        createdAt: editingProduct.createdAt || timestamp,
        updatedAt: timestamp,
      };
      updateProduct(editingProduct.id, updatedProduct);
    } else {
      // Create product
      const newProduct: Product = {
        ...data,
        id: uuid(),
        createdAt: timestamp,
        updatedAt: timestamp,
      };
      createProduct(newProduct);
    }
    setModalOpen(false);
    toast.success("Producto guardado correctamente");
  };

  // Delete product modal
  const handleDelete = (id: string) => {
    setProductToDelete(id);
  };

  const confirmDelete = () => {
    if (productToDelete) {
      deleteProduct(productToDelete);
      toast.success("Producto eliminado correctamente");
      setProductToDelete(null);
    }
  };

  const cancelDelete = () => {
    setProductToDelete(null);
  };

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = products.filter((p) => {
      const matchName = p.name.toLowerCase().includes(search.toLowerCase());
      const matchCategory = category ? p.categoryId === category : true;
      return matchName && matchCategory;
    });

    if (sortConfig) {
      filtered = filtered.sort((a, b) => {
        const { key, direction } = sortConfig;
        if (a[key] < b[key]) return direction === "asc" ? -1 : 1;
        if (a[key] > b[key]) return direction === "asc" ? 1 : -1;
        return 0;
      });
    }

    return filtered;
  }, [products, search, category, sortConfig]);

  const { currentItems, currentPage, totalPages, goToPage } = usePagination(filteredProducts, 8);

  const handleSort = (key: SortKey) => {
    setSortConfig((prev) => {
      if (prev?.key === key) {
        // Toggle direction
        return { key, direction: prev.direction === "asc" ? "desc" : "asc" };
      }
      return { key, direction: "asc" };
    });
  };

  if (isLoading) return <p className="text-gray-700 dark:text-gray-200">Cargando productos...</p>;

  return (
    <div>
      <div className="mb-4 flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
        <button
          onClick={handleCreateClick}
          className="btn-primary w-full sm:w-auto"
        >
          Crear Producto
        </button>

        <ExportButton data={products} fileName="productos" />

      </div>

      {/* Filters and toggle Grid/List */}
      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-3 sm:gap-4 mb-4">
        <div className="flex-1">
          <ProductFilters
            search={search}
            category={category}
            onSearchChange={setSearch}
            onCategoryChange={setCategory}
          />
          <SortButtons sortConfig={sortConfig} onSortChange={handleSort} />
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode("grid")}
            className={cn("btn-view-toggle", viewMode === "grid" && "active")}
            aria-label="Grid view"
          >
            <Grid size={18} />
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={cn("btn-view-toggle", viewMode === "list" && "active")}
            aria-label="List view"
          >
            <List size={18} />
          </button>
        </div>
      </div>

      {/* Render Grid/List */}
      {currentItems.length === 0 ? (
        <p>No se encontraron productos.</p>
      ) : viewMode === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3 md:gap-4">
          {currentItems.map((product) => (
            <div key={product.id} className="relative">
              <ProductCard product={product} />
              <div className="absolute top-1 right-1 sm:top-2 sm:right-2 flex gap-0.5 sm:gap-1">
                <button
                  onClick={() => handleEditClick(product)}
                  className="btn-edit text-xs sm:text-sm px-2 sm:px-2.5 py-1"
                >
                  Editar
                </button>
                <button
                  onClick={() => handleDelete(product.id)}
                  className="btn-delete text-xs sm:text-sm px-2 sm:px-2.5 py-1"
                >
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm sm:text-base">
            <thead>
              <tr className="border-b border-gray-300 dark:border-gray-600">
                {["name", "price", "stock"].map((key) => (
                  <th
                    key={key}
                    className="px-4 py-2 cursor-pointer select-none"
                    onClick={() => handleSort(key as SortKey)}
                  >
                    <div className="flex items-center gap-1">
                      {key === "name" ? "Producto" : key === "price" ? "Precio" : "Stock"}
                      {sortConfig?.key === key ? (
                        sortConfig.direction === "asc" ? (
                          <ArrowUp size={14} />
                        ) : (
                          <ArrowDown size={14} />
                        )
                      ) : null}
                    </div>
                  </th>
                ))}
                <th className="px-4 py-2">Categoría</th>
                <th className="px-4 py-2">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {currentItems.map((p) => (
                <tr
                  key={p.id}
                  className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                  <td className="px-4 py-2">{p.name}</td>
                  <td className="px-4 py-2">${p.price.toLocaleString()}</td>
                  <td className="px-4 py-2">{p.stock}</td>
                  <td className="px-4 py-2">
                    {p.categoryId === "1"
                      ? "Tecnología"
                      : p.categoryId === "2"
                      ? "Hogar"
                      : "Ropa"}
                  </td>
                  <td className="px-4 py-2 flex gap-2">
                    <button
                      onClick={() => handleEditClick(p)}
                      className="btn-edit"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="btn-delete"
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && <Pagination currentPage={currentPage} totalPages={totalPages} goToPage={goToPage} />}

      {/* Modal CRUD */}
      <CreateEditProductModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialValues={editingProduct || undefined}
        onSave={handleSave}
      />

      {/* Delete product modal */}
      <ConfirmModal
        isOpen={!!productToDelete}
        title="Confirmar eliminación"
        message="¿Estás seguro de que querés eliminar este producto? Esta acción no se puede deshacer."
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />
    </div>
  );
};

export default ProductList;
