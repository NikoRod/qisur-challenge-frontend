import { useEffect, useState } from "react";
import { Zap } from "lucide-react";

interface ProductChangeIndicatorProps {
  productId: string;
  changeType?: "created" | "updated" | "deleted";
}

export function ProductChangeIndicator({
  productId,
  changeType = "updated",
}: ProductChangeIndicatorProps) {
  const [isVisible, setIsVisible] = useState<boolean>(false);

  useEffect(() => {
    setIsVisible(true);
    const timer = setTimeout(() => setIsVisible(false), 3000);
    return () => clearTimeout(timer);
  }, [productId, changeType]);

  if (!isVisible) return null;

  const colors = {
    created: "bg-green-100 text-green-700 border-green-300",
    updated: "bg-blue-100 text-blue-700 border-blue-300",
    deleted: "bg-red-100 text-red-700 border-red-300",
  };

  const labels = {
    created: "Nuevo",
    updated: "Actualizado",
    deleted: "Eliminado",
  };

  return (
    <div
      className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold rounded-full border ${colors[changeType]} animate-pulse`}
    >
      <Zap className="w-3 h-3" />
      {labels[changeType]}
    </div>
  );
}
