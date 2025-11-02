import React from "react";
import { ShoppingCart, Tag, Box } from "lucide-react";
import MetricsCard from "./MetricsCard";
import StockChart from "./StockChart";
import PriceChart from "./PriceChart";
import ChangeHistory from "./ChangeHistory";
import { useDashboardSync } from "../../hooks/useDashboardSync";

const Dashboard: React.FC = () => {
  const { metrics, products, categories } = useDashboardSync();  

  return (
    <div>
      <h1 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4">Dashboard</h1>

      {/* Métrics */}
      <div className="grid grid-cols- sm:grid-cols-3 gap-2 sm:gap-3 md:gap-4 mb-4 sm:mb-6">
        <MetricsCard
          title="Productos"
          value={metrics.totalProducts}
          icon={<ShoppingCart className="w-5 h-5" />}
        />
        <MetricsCard
          title="Categorías"
          value={metrics.totalCategories}
          icon={<Tag className="w-5 h-5" />}
        />
        <MetricsCard
          title="Stock Total"
          value={metrics.totalStock.toLocaleString()}
          icon={<Box className="w-5 h-5" />}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 md:gap-6 mb-4 sm:mb-6">
        <StockChart products={products} categories={categories} />
        <PriceChart products={products} categories={categories} />
      </div>

      {/* Change history */}
      <ChangeHistory events={metrics.recentEvents} />
    </div>
  );
};

export default Dashboard;
