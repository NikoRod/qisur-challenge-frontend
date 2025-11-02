import { Download } from "lucide-react";
import { exportToCSV } from "../../utils/exportToCSV";

interface ExportButtonProps<T extends Record<string, any>> {
  data: T[];
  fileName: string;
}

export function ExportButton<T extends Record<string, any>>({
  data,
  fileName,
}: ExportButtonProps<T>) {
  const handleExport = () => exportToCSV(data, fileName);

  return (
    <button
      onClick={handleExport}
      className="btn-primary w-full sm:w-auto"
    >
      <Download size={18} />
      Exportar CSV
    </button>
  );
}
