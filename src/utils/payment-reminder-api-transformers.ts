import type { OrderState, PaymentMethod } from '@/types/order';
import type {
  OrderReminderStatsApiResponse,
  OverdueOrderApiResponse,
  PaymentReminder,
  PaymentReminderStats,
} from '@/types/payment-reminder';
import { isNaN } from 'lodash-es';

/**
 * Transform API response from OverdueOrderDto to PaymentReminder format
 */
export const transformOverdueOrderToPaymentReminder = (
  apiOrder: OverdueOrderApiResponse,
  isOverdue: boolean = true,
): PaymentReminder => {
  // Generate a unique ID based on order number since API doesn't provide one
  const id = `${apiOrder.orderNumber}-${Date.now()}`;

  return {
    id,
    orderNumber: apiOrder.orderNumber,
    customer: {
      name: `${apiOrder.firstName} ${apiOrder.lastName}`.trim(),
      phone: apiOrder.phone,
      email: undefined, // API doesn't provide email in this response
    },
    product: 'Sản phẩm', // API doesn't provide product info, using generic name
    total: apiOrder.totalAmount,
    deadline: apiOrder.dueDate,
    paymentStatus: isOverdue ? 'overdue' : 'pending',
    remindersSent: 0, // API doesn't provide this info, defaulting to 0
    status: isOverdue ? 'Quá hạn' : 'Sắp đến hạn',
    createdAt: new Date().toISOString(), // API doesn't provide this, using current date
    lastReminderSent: undefined,
  };
};

/**
 * Transform array of API orders to PaymentReminder array
 */
export const transformOverdueOrdersToPaymentReminders = (
  apiOrders: OverdueOrderApiResponse[],
  isOverdue: boolean = true,
): PaymentReminder[] => {
  return apiOrders.map(order =>
    transformOverdueOrderToPaymentReminder(order, isOverdue),
  );
};

/**
 * Transform API stats response to PaymentReminderStats format
 */
export const transformOrderReminderStatsToPaymentReminderStats = (
  apiStats: OrderReminderStatsApiResponse,
): PaymentReminderStats => {
  return {
    overdueCount: apiStats.overdueCount,
    upcomingCount: apiStats.upcomingCount,
    multipleRemindersCount: apiStats.manyRemindersCount, // Note: API uses 'manyRemindersCount'
    totalReminders: apiStats.totalReminders,
  };
};

/**
 * Generate a unique ID for orders (since API doesn't provide one)
 */
export const generateOrderId = (
  orderNumber: string,
  suffix?: string,
): string => {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(2, 8);
  return `${orderNumber}-${timestamp}-${random}${suffix ? `-${suffix}` : ''}`;
};

/**
 * Safely parse date string from API
 */
export const parseApiDate = (dateString: string): Date | null => {
  try {
    const date = new Date(dateString);
    return isNaN(date.getTime()) ? null : date;
  } catch {
    return null;
  }
};

/**
 * Check if an order is actually overdue based on current date
 */
export const isOrderOverdue = (dueDate: string): boolean => {
  const due = parseApiDate(dueDate);
  if (!due) {
    return false;
  }

  const now = new Date();
  return due < now;
};

/**
 * Check if an order is upcoming (due within 7 days)
 */
export const isOrderUpcoming = (dueDate: string): boolean => {
  const due = parseApiDate(dueDate);
  if (!due) {
    return false;
  }

  const now = new Date();
  const diffTime = due.getTime() - now.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  return diffDays >= 0 && diffDays <= 7;
};

/**
 * Validate API response data
 */
export const validateOverdueOrderResponse = (
  order: any,
): order is OverdueOrderApiResponse => {
  return (
    typeof order === 'object'
    && order !== null
    && typeof order.orderNumber === 'string'
    && typeof order.totalAmount === 'number'
    && typeof order.firstName === 'string'
    && typeof order.lastName === 'string'
    && typeof order.phone === 'string'
    && typeof order.dueDate === 'string'
  );
};

/**
 * Validate stats API response data
 */
export const validateOrderReminderStatsResponse = (
  stats: any,
): stats is OrderReminderStatsApiResponse => {
  return (
    typeof stats === 'object'
    && stats !== null
    && typeof stats.overdueCount === 'number'
    && typeof stats.upcomingCount === 'number'
    && typeof stats.manyRemindersCount === 'number'
    && typeof stats.totalReminders === 'number'
  );
};

// Order type for OrderDetailDialog (matching the expected structure)
export type OrderForDialog = {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  product: string;
  totalAmount: string;
  status: OrderState;
  paymentStatus: PaymentMethod;
  orderDate: string;
  dueDate: string;
  note: string;
};

/**
 * Transform PaymentReminder to Order format for OrderDetailDialog
 */
export const transformPaymentReminderToOrder = (
  paymentReminder: PaymentReminder,
): OrderForDialog => {
  return {
    id: paymentReminder.id,
    orderNumber: paymentReminder.orderNumber,
    customerName: paymentReminder.customer.name,
    customerPhone: paymentReminder.customer.phone,
    customerEmail: paymentReminder.customer.email || '',
    product: paymentReminder.product,
    totalAmount: new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(paymentReminder.total),
    status:
      paymentReminder.paymentStatus === 'overdue'
        ? ('PENDING' as OrderState)
        : ('CONFIRMED' as OrderState),
    paymentStatus: 'BANK_TRANSFER' as PaymentMethod, // Default payment method since API doesn't provide this
    orderDate: paymentReminder.createdAt
      ? new Date(paymentReminder.createdAt).toLocaleDateString('vi-VN')
      : new Date().toLocaleDateString('vi-VN'),
    dueDate: paymentReminder.deadline
      ? new Date(paymentReminder.deadline).toLocaleDateString('vi-VN')
      : '',
    note: `Đơn hàng ${paymentReminder.status}. Đã nhắc ${paymentReminder.remindersSent} lần.`,
  };
};
