export enum PaymentMethod {
  CASH = 'CASH',
  BANK_TRANSFER = 'BANK_TRANSFER',
  INSTALLMENT = 'INSTALLMENT',
  MOMO = 'MOMO',
  CUSTOM = 'CUSTOM',
}

export enum OrderState {
  DRAFT = 'DRAFT',
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
}

export const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  [PaymentMethod.CASH]: 'Tiền mặt',
  [PaymentMethod.BANK_TRANSFER]: 'Chuyển khoản',
  [PaymentMethod.INSTALLMENT]: 'Trả góp',
  [PaymentMethod.MOMO]: 'Momo',
  [PaymentMethod.CUSTOM]: 'Tùy chỉnh',
};

export const ORDER_STATE_LABELS: Record<OrderState, string> = {
  [OrderState.DRAFT]: 'Nháp',
  [OrderState.PENDING]: 'Chờ xác nhận',
  [OrderState.CONFIRMED]: 'Đã xác nhận',
};
