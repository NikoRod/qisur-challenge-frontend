import React from "react";
import { Package, Edit3, Trash2, AlertTriangle } from "lucide-react";
import type { WebSocketMessage } from "../../services/websocketSimulator";
import type { Product } from "../../types/product";

interface ChangeHistoryProps {
  events: WebSocketMessage[];
}

const ChangeHistory: React.FC<ChangeHistoryProps> = ({ events }) => {
  const getEventIcon = (type: string) => {
    switch (type) {
      case "PRODUCT_CREATED":
        return <Package className="w-4 h-4 text-green-500" />;
      case "PRODUCT_UPDATED":
        return <Edit3 className="w-4 h-4 text-blue-500" />;
      case "PRODUCT_DELETED":
        return <Trash2 className="w-4 h-4 text-red-500" />;
      case "STOCK_ALERT":
        return <AlertTriangle className="w-4 h-4 text-yellow-500" />;
      default:
        return null;
    }
  };

  const getEventLabel = (type: string) => {
    switch (type) {
      case "PRODUCT_CREATED":
        return "Producto Creado";
      case "PRODUCT_UPDATED":
        return "Producto Actualizado";
      case "PRODUCT_DELETED":
        return "Producto Eliminado";
      case "STOCK_ALERT":
        return "Alerta de Stock";
      default:
        return type;
    }
  };

  const getEventDetail = (event: WebSocketMessage): string => {
    if (event.type === "PRODUCT_CREATED" || event.type === "PRODUCT_UPDATED" || event.type === "PRODUCT_DELETED") {
    const product = event.payload as Partial<Product>;
    const name = product?.name ?? "Producto desconocido";
    const price = product?.price !== undefined ? `$${product.price.toLocaleString()}` : "Precio no disponible";
    return `${name} - ${price}`;
  }

    if (event.type === "STOCK_ALERT") {
      const alertData = event.payload as { product: Product; currentStock: number };
      return `${alertData.product.name} - ${alertData.currentStock} unidades`;
    }
    return "---";
  };

  const getRowColor = (type: string) => {
    switch (type) {
      case "PRODUCT_CREATED":
        return "bg-green-50 dark:bg-green-900/10 border-l-4 border-l-green-500";
      case "PRODUCT_UPDATED":
        return "bg-blue-50 dark:bg-blue-900/10 border-l-4 border-l-blue-500";
      case "PRODUCT_DELETED":
        return "bg-red-50 dark:bg-red-900/10 border-l-4 border-l-red-500";
      case "STOCK_ALERT":
        return "bg-yellow-50 dark:bg-yellow-900/10 border-l-4 border-l-yellow-500";
      default:
        return "bg-gray-50 dark:bg-gray-900/10";
    }
  };

  if (events.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-900 rounded-lg shadow p-6 text-center text-gray-500 dark:text-gray-400">
        <p>No hay eventos registrados</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-900 rounded-lg shadow overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Histórico de Cambios (Últimos {events.length} eventos)
        </h2>
      </div>

      <div className="overflow-x-auto max-h-[calc(100vh-20rem)]">
        <table className="w-full text-left">
          <thead className="bg-gray-50 dark:bg-gray-800">
            <tr>
              <th className="px-6 py-3 text-sm font-semibold text-gray-700 dark:text-gray-300">Tipo</th>
              <th className="px-6 py-3 text-sm font-semibold text-gray-700 dark:text-gray-300">Detalle</th>
              <th className="px-6 py-3 text-sm font-semibold text-gray-700 dark:text-gray-300">Hora</th>
              <th className="px-6 py-3 text-sm font-semibold text-gray-700 dark:text-gray-300">Fecha</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {events.map((event, idx) => (
              <tr
                key={idx}
                className={`${getRowColor(event.type)} hover:opacity-75 transition-opacity`}
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    {getEventIcon(event.type)}
                    <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
                      {getEventLabel(event.type)}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-700 dark:text-gray-300">
                  {getEventDetail(event)}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                  {new Date(event.timestamp).toLocaleTimeString("es-AR", {
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                  })}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                  {new Date(event.timestamp).toLocaleDateString("es-AR", {
                    year: "numeric",
                    month: "2-digit",
                    day: "2-digit",
                  })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ChangeHistory;
