// src/utils/exportToExcel.ts
import * as XLSX from 'xlsx';

export type ExcelColumn = { key: string; label: string };

export function exportToExcel<T extends Record<string, any>>(
  data: T[],
  columns: ExcelColumn[],
  fileName: string = 'data.xlsx',
) {
  const worksheetData = [
    columns.map(col => col.label),
    ...data.map(row => columns.map(col => row[col.key])),
  ];
  const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
  XLSX.writeFile(workbook, fileName);
}
