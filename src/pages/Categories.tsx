import React from "react";
import CategoryList from "../components/categories/CategoryList";

const Categories: React.FC = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Categorías</h1>
      <p className="mb-6">
        Gestión y validación de categorías.
      </p>
      <CategoryList />
    </div>
  );
};

export default Categories;
