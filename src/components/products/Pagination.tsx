import React from "react";
import { cn } from "../../utils/cn";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  goToPage: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, goToPage }) => {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex gap-2 justify-center mt-6">
      <button
        onClick={() => goToPage(currentPage - 1)}
        disabled={currentPage === 1}
        className={cn(
          "px-3 py-1 rounded-lg transition-colors",
          currentPage === 1
            ? "bg-gray-300 dark:bg-gray-700 cursor-not-allowed"
            : "bg-(--color-primary) text-white hover:bg-indigo-500"
        )}
      >
        Prev
      </button>

      {pages.map((page) => (
        <button
          key={page}
          onClick={() => goToPage(page)}
          className={cn(
            "px-3 py-1 rounded-lg transition-colors",
            page === currentPage
              ? "bg-(--color-primary) text-white"
              : "bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-(--color-primary) hover:text-white"
          )}
        >
          {page}
        </button>
      ))}

      <button
        onClick={() => goToPage(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={cn(
          "px-3 py-1 rounded-lg transition-colors",
          currentPage === totalPages
            ? "bg-gray-300 dark:bg-gray-700 cursor-not-allowed"
            : "bg-(--color-primary) text-white hover:bg-indigo-500"
        )}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
