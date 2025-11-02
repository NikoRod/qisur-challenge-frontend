import React, { useEffect, useState } from "react";
import { cn } from "../../utils/cn";

interface MetricsCardProps {
  title: string;
  value: number | string;
  icon?: React.ReactNode;
  className?: string;
}

const MetricsCard: React.FC<MetricsCardProps> = ({ title, value, icon, className }) => {
  const [isUpdating, setIsUpdating] = useState<boolean>(false);

  useEffect(() => {
    setIsUpdating(true);
    const timer = setTimeout(() => setIsUpdating(false), 500);
    return () => clearTimeout(timer);
  }, [value]);

  return (
    <div
      className={cn(
        "bg-white dark:bg-gray-900 p-4 rounded-lg shadow flex items-center gap-4 transition-all duration-300",
        className
      )}
    >
      {icon && <div className="text-indigo-600 dark:text-indigo-400">{icon}</div>}
      <div>
        <p className="text-gray-500 dark:text-gray-400 text-sm">{title}</p>
        <p className={cn(
          "text-xl font-semibold text-gray-900 dark:text-gray-100 transition-all",
          isUpdating && "text-purple-600 dark:text-purple-400"
        )}>
          {value}
        </p>
      </div>
    </div>
  );
};

export default MetricsCard;
