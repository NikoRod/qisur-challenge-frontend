export function exportToCSV<T extends Record<string, any>>(
  data: T[],
  fileName: string
): void {
  if (!data || data.length === 0) {
    console.warn("No hay datos para exportar");
    return;
  }

  const headers = Object.keys(data[0]);
  const csvRows = [];

  // Header
  csvRows.push(headers.join(","));

  // Rows
  for (const row of data) {
    const values = headers.map((header) => {
      const val = row[header];
      const escaped = typeof val === "string" ? `"${val.replace(/"/g, '""')}"` : val;
      return escaped;
    });
    csvRows.push(values.join(","));
  }

  const csvString = csvRows.join("\n");
  const blob = new Blob([csvString], { type: "text/csv;charset=utf-8;" });

  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.setAttribute("download", `${fileName}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
