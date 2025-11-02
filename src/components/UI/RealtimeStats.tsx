import { useEffect, useState } from "react";
import { TrendingUp, AlertTriangle } from "lucide-react";
import { wsSimulator } from "../../services/websocketSimulator";
import type { WebSocketMessage } from "../../services/websocketSimulator";

interface Stats {
  created: number;
  updated: number;
  deleted: number;
  stockAlerts: number;
}

export function RealtimeStats() {
  const [stats, setStats] = useState<Stats>({
    created: 0,
    updated: 0,
    deleted: 0,
    stockAlerts: 0,
  });

  useEffect(() => {
    const handleMessage = (message: WebSocketMessage) => {
      setStats((prev) => {
        switch (message.type) {
          case "PRODUCT_CREATED":
            return { ...prev, created: prev.created + 1 };
          case "PRODUCT_UPDATED":
            return { ...prev, updated: prev.updated + 1 };
          case "PRODUCT_DELETED":
            return { ...prev, deleted: prev.deleted + 1 };
          case "STOCK_ALERT":
            return { ...prev, stockAlerts: prev.stockAlerts + 1 };
          default:
            return prev;
        }
      });
    };

    wsSimulator.on("message", handleMessage);

    return () => {
      wsSimulator.off("message", handleMessage);
    };
  }, []);

  const handleReset = () => {
    setStats({
      created: 0,
      updated: 0,
      deleted: 0,
      stockAlerts: 0,
    });
  };

  const total = stats.created + stats.updated + stats.deleted + stats.stockAlerts;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-purple-600" />
          <h3 className="font-semibold text-gray-900 dark:text-white">
            Estadísticas en Vivo
          </h3>
        </div>
        <button
          onClick={handleReset}
          className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded transition-colors"
        >
          Reiniciar
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Created */}
        <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg border border-green-200 dark:border-green-800">
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">
            {stats.created}
          </div>
          <div className="text-xs text-green-700 dark:text-green-300 mt-1">
            Creados
          </div>
        </div>

        {/* Updated */}
        <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            {stats.updated}
          </div>
          <div className="text-xs text-blue-700 dark:text-blue-300 mt-1">
            Actualizados
          </div>
        </div>

        {/* Deleted */}
        <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg border border-red-200 dark:border-red-800">
          <div className="text-2xl font-bold text-red-600 dark:text-red-400">
            {stats.deleted}
          </div>
          <div className="text-xs text-red-700 dark:text-red-300 mt-1">
            Eliminados
          </div>
        </div>

        {/* Stock alerts */}
        <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg border border-yellow-200 dark:border-yellow-800">
          <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
            {stats.stockAlerts}
          </div>
          <div className="text-xs text-yellow-700 dark:text-yellow-300 mt-1">
            Alertas Stock
          </div>
        </div>
      </div>

      {/* Total */}
      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600 dark:text-gray-400">
            Total de eventos en tiempo real
          </span>
          <span className="text-lg font-bold text-purple-600 dark:text-purple-400">
            {total}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg flex gap-2">
        <AlertTriangle className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
        <p className="text-xs text-blue-700 dark:text-blue-300">
          Los eventos se generan automáticamente cada 8 segundos.
        </p>
      </div>
    </div>
  );
}
