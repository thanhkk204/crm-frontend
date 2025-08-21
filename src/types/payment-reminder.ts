// API Response Types (matching the GraphQL schema)
export type OverdueOrderApiResponse = {
  orderNumber: string;
  totalAmount: number;
  firstName: string;
  lastName: string;
  phone: string;
  dueDate: string;
};

export type OrderReminderStatsApiResponse = {
  overdueCount: number;
  upcomingCount: number;
  manyRemindersCount: number;
  totalReminders: number;
};

// UI Types (for component usage)
export type Customer = {
  name: string;
  phone: string;
  email?: string;
};

export type PaymentReminder = {
  id: string;
  orderNumber: string;
  customer: Customer;
  product: string;
  total: number;
  deadline: string | null;
  paymentStatus: 'pending' | 'paid' | 'overdue';
  remindersSent: number;
  status: string;
  createdAt: string;
  lastReminderSent?: string;
};

export type PaymentReminderStats = {
  overdueCount: number;
  upcomingCount: number;
  multipleRemindersCount: number;
  totalReminders: number;
};

export type BulkOperationType = 'send_reminder' | 'mark_paid' | 'export_csv';

export type NotificationMessage = {
  message: string;
  type: 'success' | 'error' | 'info';
} | null;
