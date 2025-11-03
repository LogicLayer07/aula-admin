import { Building } from "@/lib/types/building";

/**
 * Convert buildings data to CSV format
 * @param buildings - Array of building objects
 * @returns CSV string
 */
export function convertBuildingsToCSV(buildings: Building[]): string {
  if (buildings.length === 0) {
    return "";
  }

  // Define CSV headers
  const headers = [
    "ID",
    "Navn",
    "Adresse",
    "Beskrivelse",
    "Bilde URL",
    "Byggeår",
    "Tidligere bruk",
    "Innsender navn",
    "Innsender e-post",
    "Er eier",
    "Eiers ønsker",
    "Breddegrad",
    "Lengdegrad",
    "Opprettet",
    "Oppdatert",
  ];

  // Create CSV rows
  const rows = buildings.map((building) => {
    return [
      building.id,
      building.name,
      building.address,
      building.description || "",
      building.image_url || "",
      building.year_built?.toString() || "",
      building.earlier_use || "",
      building.submitter_name,
      building.submitter_email,
      building.is_owner !== null ? (building.is_owner ? "Ja" : "Nei") : "",
      building.owner_wishes || "",
      building.lat.toString(),
      building.lng.toString(),
      formatDateForCSV(building.created_at),
      building.updated_at ? formatDateForCSV(building.updated_at) : "",
    ];
  });

  // Combine headers and rows
  const csvContent = [
    headers.join(","),
    ...rows.map((row) => row.map((cell) => escapeCSVCell(cell)).join(",")),
  ].join("\n");

  return csvContent;
}

/**
 * Escape CSV cell content to handle commas, quotes, and newlines
 * @param cell - Cell content
 * @returns Escaped cell content
 */
function escapeCSVCell(cell: string): string {
  if (cell === null || cell === undefined) {
    return "";
  }

  const cellStr = cell.toString();

  // If cell contains comma, quote, or newline, wrap in quotes and escape existing quotes
  if (cellStr.includes(",") || cellStr.includes('"') || cellStr.includes("\n")) {
    return `"${cellStr.replace(/"/g, '""')}"`;
  }

  return cellStr;
}

/**
 * Format date for CSV export
 * @param dateString - ISO date string
 * @returns Formatted date string
 */
function formatDateForCSV(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleString("nb-NO", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/**
 * Download CSV file
 * @param csvContent - CSV content string
 * @param filename - Filename for the download
 */
export function downloadCSV(csvContent: string, filename: string = "bygg.csv"): void {
  // Create a Blob with UTF-8 BOM for proper Excel compatibility
  const BOM = "\uFEFF";
  const blob = new Blob([BOM + csvContent], { type: "text/csv;charset=utf-8;" });

  // Create download link
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);

  link.setAttribute("href", url);
  link.setAttribute("download", filename);
  link.style.visibility = "hidden";

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  // Clean up
  URL.revokeObjectURL(url);
}

/**
 * Export buildings to CSV and trigger download
 * @param buildings - Array of building objects
 * @param filename - Optional filename (default: "bygg.csv")
 */
export function exportBuildingsToCSV(
  buildings: Building[],
  filename: string = "bygg.csv"
): void {
  const csvContent = convertBuildingsToCSV(buildings);
  if (csvContent) {
    downloadCSV(csvContent, filename);
  }
}

