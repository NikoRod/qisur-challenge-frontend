import type { ChangeEvent } from "react";
import { ChevronDown } from "lucide-react";
import { useCategories } from "../../hooks/useCategories";

interface ProductFiltersProps {
  search: string;
  category: string;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
}

const ProductFilters: React.FC<ProductFiltersProps> = ({
  search,
  category,
  onSearchChange,
  onCategoryChange,
}) => {
  const { categories } = useCategories();

  return (
    <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 mb-4">
      <input
        type="text"
        placeholder="Buscar producto..."
        value={search}
        onChange={(e: ChangeEvent<HTMLInputElement>) => onSearchChange(e.target.value)}
        className="px-3 sm:px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-(--color-primary) flex-1 text-sm sm:text-base"
      />
      <div className="relative inline-block md:w-64">
        <select
          value={category}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="appearance-none w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-sm sm:text-base"
        >
          <option value="">Todas las categorías</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
          <ChevronDown />
        </div>
      </div>
    </div>
  );
};

export default ProductFilters;
