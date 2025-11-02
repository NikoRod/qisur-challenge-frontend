import React, { useMemo } from "react";
import Chart from "react-apexcharts";
import type { Product } from "../../types/product";
import type { Category } from "../../types/category";
import { useIsMobile } from "../../utils/isMobile";

interface PriceChartProps {
  products: Product[];
  categories: Category[];
}

const PriceChart: React.FC<PriceChartProps> = ({ products, categories }) => {

  const isMobile = useIsMobile();

  const series = useMemo(() => {
    return categories.map((cat) => {
      const productsInCategory = products.filter((p) => p.categoryId === cat.id);
      if (productsInCategory.length === 0) return 0;
      const totalPrice = productsInCategory.reduce((sum, p) => sum + p.price, 0);
      return Math.round((totalPrice / productsInCategory.length) * 100) / 100;
    });
  }, [products, categories]);

  const options = useMemo(
    () => ({
      chart: {
        id: "price-chart",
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
          colors: ["#FF7A59"],
        },
        formatter: (val: number) => {
          return `$${new Intl.NumberFormat('es-AR', { 
            minimumFractionDigits: 2, 
            maximumFractionDigits: 2 
          }).format(val)}`;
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
          text: "Precio Promedio ($)",
          style: {
            fontSize: "12px",
            fontWeight: 600,
          },
        },
        labels: {
          formatter: (val: number) => {
            return `$${new Intl.NumberFormat('es-AR', { 
              minimumFractionDigits: 2, 
              maximumFractionDigits: 2 
            }).format(val)}`;
          },
        },
      },
      fill: {
        opacity: 1,
        colors: ["#FF7A59"],
      },
      tooltip: {
        enabled: true,
        y: {
          formatter: (val: number) => {
            return `$${new Intl.NumberFormat('es-AR', { 
              minimumFractionDigits: 2, 
              maximumFractionDigits: 2 
            }).format(val)}`;
          },
        },
        theme: "dark",
        fixed: {
          enabled: isMobile,
          position: "topCenter",
          offsetX: 0,
          offsetY: -10,
        },
      },
      colors: ["#FF7A59"],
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
          Precio Promedio por Categoría
        </h3>
        {series.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400 text-sm">No hay datos disponibles</p>
        ) : (
          <Chart options={options} series={[{ name: "Precio Promedio", data: series }]} type="bar" height={350} />
        )}
      </div>
    </div>
  );
};

export default React.memo(PriceChart);
