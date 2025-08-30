// src/utils/exportToExcel.ts
import * as XLSX from 'xlsx';

export type ExcelColumn = { key: string; label: string; width?: number };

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

  // Set column widths - use custom width if provided, otherwise use default based on content type
  const columnWidths = columns.map((col) => {
    if (col.width) {
      return { wch: col.width };
    }

    // Auto-determine width based on column label and common patterns (moderate sizes)
    const label = col.label.toLowerCase();
    if (label.includes('email')) {
      return { wch: 35 }; // giảm từ 40 xuống 35
    }
    if (label.includes('sản phẩm') || label.includes('product')) {
      return { wch: 38 }; // giảm từ 45 xuống 38
    }
    if (
      label.includes('khách hàng')
      || label.includes('customer')
      || label.includes('tên')
    ) {
      return { wch: 30 }; // giảm từ 35 xuống 30
    }
    if (label.includes('địa chỉ') || label.includes('address')) {
      return { wch: 42 }; // giảm từ 50 xuống 42
    }
    if (
      label.includes('ghi chú')
      || label.includes('note')
      || label.includes('mô tả')
    ) {
      return { wch: 35 }; // giảm từ 40 xuống 35
    }
    if (label.includes('phương thức') || label.includes('method')) {
      return { wch: 22 }; // giảm từ 25 xuống 22
    }
    if (label.includes('trạng thái') || label.includes('status')) {
      return { wch: 22 }; // giảm từ 25 xuống 22
    }
    if (
      label.includes('ngày')
      || label.includes('date')
      || label.includes('time')
    ) {
      return { wch: 16 }; // giảm từ 18 xuống 16
    }
    if (
      label.includes('số')
      || label.includes('phone')
      || label.includes('sdt')
    ) {
      return { wch: 16 }; // giảm từ 18 xuống 16
    }
    if (
      label.includes('tiền')
      || label.includes('amount')
      || label.includes('price')
    ) {
      return { wch: 18 }; // giảm từ 20 xuống 18
    }
    if (
      label.includes('mã')
      || label.includes('id')
      || label.includes('code')
    ) {
      return { wch: 18 }; // giảm từ 20 xuống 18
    }

    // Default width
    return { wch: 22 }; // giảm từ 25 xuống 22
  });

  worksheet['!cols'] = columnWidths;

  // Style header row
  const headerRange = XLSX.utils.decode_range(worksheet['!ref'] || 'A1');
  for (let col = headerRange.s.c; col <= headerRange.e.c; col++) {
    const cellAddress = XLSX.utils.encode_cell({ r: 0, c: col });
    if (!worksheet[cellAddress]) {
      continue;
    }
    worksheet[cellAddress].s = {
      font: { bold: true },
      fill: { fgColor: { rgb: 'E5E7EB' } },
      alignment: { horizontal: 'center' },
    };
  }

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Sheet1');
  XLSX.writeFile(workbook, fileName);
}
