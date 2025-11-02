import ProductList from "../components/products/ProductList";

const Products: React.FC = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">Gestión de Productos</h1>
      <ProductList />
    </div>
  );
};

export default Products;
