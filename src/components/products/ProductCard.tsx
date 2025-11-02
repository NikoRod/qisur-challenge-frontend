import type { Product } from "../../types/product";

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-4 flex flex-col gap-2 transition-transform hover:scale-[1.02]">
      <img
        src={product.image || "/placeholder.png"}
        alt={product.name}
        className="w-full h-40 object-cover rounded"
      />
      <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">{product.name}</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400">Precio: ${product.price.toLocaleString()}</p>
      <p className="text-sm text-gray-500 dark:text-gray-400">Stock: {product.stock}</p>
    </div>
  );
};

export default ProductCard;
