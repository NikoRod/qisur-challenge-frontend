import React from "react";
import { ArrowUp, ArrowDown } from "lucide-react";
import { cn } from "../../utils/cn";
import type { SortKey, SortConfig } from "../../types/product";

interface SortButtonsProps {
  sortConfig: SortConfig | null;
  onSortChange: (key: SortKey) => void;
}

const SortButtons: React.FC<SortButtonsProps> = ({ sortConfig, onSortChange }) => {
  const keys: { key: SortKey; label: string }[] = [
    { key: "name", label: "Nombre" },
    { key: "price", label: "Precio" },
    { key: "stock", label: "Stock" },
  ];

  return (
    <div className="flex gap-2 mb-4">
      {keys.map(({ key, label }) => {
        const isActive = sortConfig?.key === key;
        const direction = sortConfig?.direction;

        return (
          <button
            key={key}
            onClick={() => onSortChange(key)}
            className={cn(
              "flex items-center gap-1 px-3 py-1 rounded-lg transition-colors text-sm font-medium",
              isActive
                ? "bg-(--color-primary) text-white"
                : "bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-(--color-primary) hover:text-white"
            )}
          >
            {label}
            {isActive && (direction === "asc" ? <ArrowUp size={14} /> : <ArrowDown size={14} />)}
          </button>
        );
      })}
    </div>
  );
};

export default SortButtons;
