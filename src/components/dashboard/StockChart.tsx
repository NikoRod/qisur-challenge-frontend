import React, { useMemo } from "react";
import Chart from "react-apexcharts";
import type { Product } from "../../types/product";
import type { Category } from "../../types/category";

interface StockChartProps {
  products: Product[];
  categories: Category[];
}

const StockChart: React.FC<StockChartProps> = ({ products, categories }) => {

  const series = useMemo(() => {
    return categories.map((cat) => {
      const totalStock = products
        .filter((p) => p.categoryId === cat.id)
        .reduce((sum, p) => sum + p.stock, 0);
      return totalStock;
    });
  }, [products, categories]);

  const options = useMemo(
    () => ({
      chart: {
        id: "stock-chart",
        animations: {
          enabled: true,
          easing: "easeinout",
          speed: 800,
          animateGradually: {
            enabled: true,
            delay: 150,
          },
          dynamicAnimation: {
            enabled: true,
            speed: 150,
          },
        },
        toolbar: {
          show: false,
        },
      },
      plotOptions: {
        bar: {
          horizontal: false,
          columnWidth: "55%",
          borderRadius: 4,
          dataLabels: {
            position: "top",
          },
        },
      },
      dataLabels: {
        enabled: window.innerWidth > 640,
        offsetY: -20,
        style: {
          fontSize: "12px",
          colors: ["#5E4AE3"],
        },
        formatter: (val: number) => {
          return new Intl.NumberFormat("es-AR", {
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
          }).format(val);
        },
      },
      stroke: {
        show: true,
        width: 2,
        colors: ["transparent"],
      },
      xaxis: {
        categories: categories.map((c) => c.name),
        title: {
          text: "Categorías",
          style: {
            fontSize: "12px",
            fontWeight: 600,
          },
        },
        tickPlacement: "on",
      },
      yaxis: {
        title: {
          text: "Stock Total",
          style: {
            fontSize: "12px",
            fontWeight: 600,
          },
        },
        labels: {
          formatter: (val: number) => {
            return new Intl.NumberFormat("es-AR", {
              minimumFractionDigits: 0,
              maximumFractionDigits: 0,
            }).format(val);
          },
        },
      },
      fill: {
        opacity: 1,
        colors: ["#5E4AE3"],
      },
      tooltip: {
        y: {
          formatter: (val: number) => {
            return new Intl.NumberFormat("es-AR", {
              minimumFractionDigits: 0,
              maximumFractionDigits: 0,
            }).format(val);
          },
        },
        theme: "dark",
      },
      colors: ["#5E4AE3"],
      grid: {
        show: true,
        borderColor: "#e0e0e0",
        strokeDashArray: 3,
        xaxis: {
          lines: {
            show: false,
          },
        },
      },
      states: {
        hover: {
          filter: {
            type: "darken",
            value: 0.15,
          },
        },
        active: {
          filter: {
            type: "darken",
            value: 0.15,
          },
        },
      },
    }),
    [categories]
  );

  return (
    <div className={`transition-all duration-300`}>
      <div className="bg-white dark:bg-gray-900 rounded-lg shadow p-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Stock por Categoría
        </h3>
        
        {series.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400 text-sm">No hay datos disponibles</p>
        ) : (
          <Chart options={options} series={[{ name: "Stock", data: series }]} type="bar" height={350} />
        )}
      </div>
    </div>
  );
};

export default React.memo(StockChart);
