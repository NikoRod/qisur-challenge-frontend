import { useEffect, useState } from "react";
import { Bell, Package, AlertTriangle, Trash2, Edit3 } from "lucide-react";
import { wsSimulator, type WebSocketMessage } from "../../services/websocketSimulator";
import type { Product } from "../../types/product";

interface Notification {
  id: string;
  type: "created" | "updated" | "deleted" | "stock_alert";
  title: string;
  message: string;
  timestamp: Date;
  icon: React.ReactNode;
}

export function RealtimeNotification() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState<number>(0);
  const [isOpen, setIsOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleMessage = (message: WebSocketMessage) => {
      const notification: Notification = {
        id: `${message.type}-${message.timestamp}`,
        type: "created",
        title: "",
        message: "",
        timestamp: new Date(message.timestamp),
        icon: <Package className="w-4 h-4" />,
      };

      switch (message.type) {
        case "PRODUCT_CREATED": {
          const product = message.payload as Product;
          notification.type = "created";
          notification.title = "Nuevo Producto";
          notification.message = `${product.name} ha sido agregado al inventario`;
          notification.icon = <Package className="w-4 h-4 text-green-500" />;
          break;
        }

        case "PRODUCT_UPDATED": {
          const product = message.payload as Product;
          notification.type = "updated";
          notification.title = "Producto Actualizado";
          notification.message = `${product.name} ha sido modificado`;
          notification.icon = <Edit3 className="w-4 h-4 text-blue-500" />;
          break;
        }

        case "PRODUCT_DELETED": {
          notification.type = "deleted";
          notification.title = "Producto Eliminado";
          notification.message = `El producto ha sido removido del inventario`;
          notification.icon = <Trash2 className="w-4 h-4 text-red-500" />;
          break;
        }

        case "STOCK_ALERT": {
          const alertData = message.payload as {
            product: Product;
            threshold: number;
            currentStock: number;
          };
          notification.type = "stock_alert";
          notification.title = "⚠️ Alerta de Stock";
          notification.message = `${alertData.product.name} tiene solo ${alertData.currentStock} unidades`;
          notification.icon = <AlertTriangle className="w-4 h-4 text-yellow-500" />;
          break;
        }

        default:
          return;
      }

      setNotifications((prev) => [notification, ...prev].slice(0, 10));
      setUnreadCount((prev) => prev + 1);
    };

    wsSimulator.on("message", handleMessage);

    return () => {
      wsSimulator.off("message", handleMessage);
    };
  }, []);

  const handleOpen = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      setUnreadCount(0);
    }
  };

  const handleClearAll = () => {
    setNotifications([]);
    setUnreadCount(0);
  };

  const getNotificationColor = (type: Notification["type"]) => {
    switch (type) {
      case "created":
        return "border-l-4 border-l-green-500 bg-green-50";
      case "updated":
        return "border-l-4 border-l-blue-500 bg-blue-50";
      case "deleted":
        return "border-l-4 border-l-red-500 bg-red-50";
      case "stock_alert":
        return "border-l-4 border-l-yellow-500 bg-yellow-50";
      default:
        return "border-l-4 border-l-gray-500 bg-gray-50";
    }
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);

    if (seconds < 60) return "Hace unos segundos";
    if (minutes < 60) return `Hace ${minutes}m`;
    return date.toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className="relative">
      {/* Notification button */}
      <button
        onClick={handleOpen}
        className="relative p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
        title="Notificaciones en tiempo real"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-500 rounded-full">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {/* Notification panel */}
      {isOpen && (
        <div className="fixed top-16 inset-0 sm:inset-auto sm:right-12 sm:mt-2 sm:w-96 z-50">
          <div className="sm:hidden absolute inset-0 bg-black/30"></div>

          {/* Notification container */}
          <div className="relative bg-white rounded-lg sm:rounded-lg shadow-2xl max-h-full sm:max-h-96 overflow-y-auto">
            <div className="sticky top-0 bg-linear-to-r from-purple-600 to-purple-700 text-white p-4 flex justify-between items-center">
              <h3 className="font-semibold flex items-center gap-2">
                <Bell className="w-4 h-4" />
                Notificaciones en Vivo
              </h3>
              {notifications.length > 0 && (
                <button
                  onClick={handleClearAll}
                  className="text-xs hover:bg-purple-800 px-2 py-1 rounded transition-colors"
                >
                  Limpiar
                </button>
              )}
            </div>

            {/* Notification list */}
            <div className="divide-y">
              {notifications.length === 0 ? (
                <div className="p-8 text-center text-gray-500">
                  <Bell className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p className="text-sm">No hay notificaciones</p>
                </div>
              ) : (
                notifications.map((notif) => (
                  <div
                    key={notif.id}
                    className={`p-4 hover:bg-gray-50 transition-colors ${getNotificationColor(notif.type)}`}
                  >
                    <div className="flex gap-3">
                      <div className="shrink-0 mt-1">{notif.icon}</div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-gray-900">{notif.title}</p>
                        <p className="text-sm text-gray-600 mt-1 truncate">{notif.message}</p>
                        <p className="text-xs text-gray-500 mt-2">{formatTime(notif.timestamp)}</p>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Notification footer info */}
            {notifications.length > 0 && (
              <div className="bg-gray-50 px-4 py-3 text-xs text-gray-600 border-t">
                Mostrando {notifications.length} de las últimas notificaciones
              </div>
            )}
          </div>
        </div>

      )}
    </div>
  );
}
