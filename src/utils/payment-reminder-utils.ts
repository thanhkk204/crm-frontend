import type { PaymentReminder } from '@/types/payment-reminder';
import { isNaN } from 'lodash-es';

/**
 * Format currency amount to Vietnamese format
 */
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

/**
 * Calculate time remaining until deadline
 */
export const calculateTimeRemaining = (deadline: string | null): string => {
  if (!deadline) {
    return 'Không xác định';
  }

  try {
    const now = new Date();
    const dueDate = new Date(deadline);

    // Check if date is valid
    if (isNaN(dueDate.getTime())) {
      return 'Không xác định';
    }

    const diffTime = dueDate.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) {
      return `${Math.abs(diffDays)} ngày`;
    } else if (diffDays === 0) {
      return 'Hôm nay';
    } else if (diffDays === 1) {
      return '1 ngày';
    } else {
      return `${diffDays} ngày`;
    }
  } catch {
    return 'Không xác định';
  }
};

/**
 * Calculate days overdue
 */
export const calculateDaysOverdue = (deadline: string | null): number => {
  if (!deadline) {
    return 0;
  }

  try {
    const now = new Date();
    const dueDate = new Date(deadline);

    // Check if date is valid
    if (isNaN(dueDate.getTime())) {
      return 0;
    }

    const diffTime = now.getTime() - dueDate.getTime();
    return Math.max(0, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
  } catch {
    return 0;
  }
};

/**
 * Get reminder badge color based on count
 */
export const getReminderBadgeColor = (count: number): string => {
  if (count >= 3) {
    return 'bg-red-100 text-red-800';
  } else if (count >= 2) {
    return 'bg-yellow-100 text-yellow-800';
  } else {
    return 'bg-blue-100 text-blue-800';
  }
};

/**
 * Filter orders by status
 */
export const filterOrdersByStatus = (
  orders: PaymentReminder[],
  status: 'overdue' | 'upcoming' | 'multiple_reminders',
): PaymentReminder[] => {
  const now = new Date();

  switch (status) {
    case 'overdue':
      return orders.filter((order) => {
        if (!order.deadline) {
          return false;
        }
        try {
          const deadline = new Date(order.deadline);
          if (isNaN(deadline.getTime())) {
            return false;
          }
          return deadline < now && order.paymentStatus !== 'paid';
        } catch {
          return false;
        }
      });

    case 'upcoming':
      return orders.filter((order) => {
        if (!order.deadline) {
          return false;
        }
        try {
          const deadline = new Date(order.deadline);
          if (isNaN(deadline.getTime())) {
            return false;
          }
          const diffDays = Math.ceil(
            (deadline.getTime() - now.getTime()) / (1000 * 60 * 60 * 24),
          );
          return (
            diffDays >= 0 && diffDays <= 7 && order.paymentStatus !== 'paid'
          );
        } catch {
          return false;
        }
      });

    case 'multiple_reminders':
      return orders.filter(
        order => order.remindersSent >= 2 && order.paymentStatus !== 'paid',
      );

    default:
      return orders;
  }
};

/**
 * Calculate total reminders sent
 */
export const calculateTotalReminders = (orders: PaymentReminder[]): number => {
  return orders.reduce((sum, order) => sum + order.remindersSent, 0);
};

/**
 * Export orders to Excel
 */
export const exportOrdersToExcel = async (
  orders: PaymentReminder[],
  filename: string = 'don-hang-qua-han.xlsx',
): Promise<void> => {
  try {
    // Import xlsx dynamically to avoid SSR issues
    const XLSX = await import('xlsx');
    const headers = [
      'Mã đơn',
      'Khách hàng',
      'Số điện thoại',
      'Email',
      'Sản phẩm',
      'Tổng tiền',
      'Hạn thanh toán',
      'Trạng thái',
      'Số lần nhắc',
      'Lần nhắc cuối',
    ];

    const worksheetData = [
      headers,
      ...orders.map(order => [
        order.orderNumber,
        order.customer.name,
        order.customer.phone,
        order.customer.email || '',
        order.product,
        formatCurrency(order.total),
        order.deadline
          ? new Date(order.deadline).toLocaleDateString('vi-VN')
          : '',
        order.status,
        order.remindersSent.toString(),
        order.lastReminderSent
          ? new Date(order.lastReminderSent).toLocaleDateString('vi-VN')
          : '',
      ]),
    ];

    const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);

    // Set column widths for better readability (moderate widths)
    const columnWidths = [
      { wch: 18 }, // Mã đơn - giảm từ 20 xuống 18
      { wch: 30 }, // Khách hàng - giảm từ 35 xuống 30
      { wch: 16 }, // Số điện thoại - giảm từ 18 xuống 16
      { wch: 35 }, // Email - giảm từ 40 xuống 35
      { wch: 38 }, // Sản phẩm - giảm từ 45 xuống 38
      { wch: 18 }, // Tổng tiền - giữ nguyên 18
      { wch: 16 }, // Hạn thanh toán - giảm từ 18 xuống 16
      { wch: 22 }, // Trạng thái - giảm từ 25 xuống 22
      { wch: 14 }, // Số lần nhắc - giảm từ 15 xuống 14
      { wch: 18 }, // Lần nhắc cuối - giảm từ 20 xuống 18
    ];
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
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Đơn hàng quá hạn');
    XLSX.writeFile(workbook, filename);
  } catch (error) {
    console.error('Error exporting to Excel:', error);
    throw new Error('Không thể xuất file Excel. Vui lòng thử lại.');
  }
};

/**
 * Export orders to CSV (legacy function - kept for backward compatibility)
 */
export const exportOrdersToCSV = (
  orders: PaymentReminder[],
  filename: string = 'payment-reminders.csv',
): void => {
  const headers = [
    'Mã đơn',
    'Khách hàng',
    'Số điện thoại',
    'Email',
    'Sản phẩm',
    'Tổng tiền',
    'Hạn thanh toán',
    'Trạng thái',
    'Số lần nhắc',
    'Lần nhắc cuối',
  ];

  const csvContent = [
    headers.join(','),
    ...orders.map(order =>
      [
        order.orderNumber,
        order.customer.name,
        order.customer.phone,
        order.customer.email || '',
        order.product,
        formatCurrency(order.total),
        order.deadline
          ? new Date(order.deadline).toLocaleDateString('vi-VN')
          : '',
        order.status,
        order.remindersSent.toString(),
        order.lastReminderSent
          ? new Date(order.lastReminderSent).toLocaleDateString('vi-VN')
          : '',
      ]
        .map(field => `"${field}"`)
        .join(','),
    ),
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

/**
 * Format date to Vietnamese format
 */
export const formatDate = (dateString: string | null): string => {
  if (!dateString) {
    return 'Không xác định';
  }

  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) {
      return 'Không xác định';
    }

    return date.toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
  } catch {
    return 'Không xác định';
  }
};

/**
 * Get payment status color
 */
export const getPaymentStatusColor = (status: string): string => {
  switch (status.toLowerCase()) {
    case 'paid':
      return 'text-green-600';
    case 'overdue':
      return 'text-red-600';
    case 'pending':
      return 'text-yellow-600';
    default:
      return 'text-gray-600';
  }
};
