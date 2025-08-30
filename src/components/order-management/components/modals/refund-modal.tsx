'use client';

import { Button } from '../ui/button';

type RefundModalProps = {
  isOpen: boolean;
  refundData: {
    amount: number;
    method: string;
    reason: string;
    notes: string;
  };
  onRefundDataChange: (
    field: keyof RefundModalProps['refundData'],
    value: string | number,
  ) => void;
  onClose: () => void;
  onConfirm: () => void;
  maxAmount: number;
  formatCurrency: (amount: number) => string;
};

export const RefundModal = ({
  isOpen,
  refundData,
  onRefundDataChange,
  onClose,
  onConfirm,
  maxAmount,
  formatCurrency,
}: RefundModalProps) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-60">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
        <div className="p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Hoàn tiền/Hủy đơn
          </h3>

          <div className="space-y-4">
            <div>
              <label
                htmlFor="refund-amount"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Số tiền hoàn (VNĐ)
              </label>
              <input
                id="refund-amount"
                type="number"
                min="0"
                max={maxAmount}
                value={refundData.amount}
                onChange={e =>
                  onRefundDataChange(
                    'amount',
                    Number.parseFloat(e.target.value) || 0,
                  )}
                className="w-full border border-gray-300 rounded px-3 py-2"
                placeholder={`Tối đa: ${formatCurrency(maxAmount)}`}
              />
            </div>

            <div>
              <label
                htmlFor="refund-method"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Phương thức hoàn
              </label>
              <select
                id="refund-method"
                value={refundData.method}
                onChange={e => onRefundDataChange('method', e.target.value)}
                className="w-full border border-gray-300 rounded px-3 py-2"
              >
                <option value="transfer">Chuyển khoản</option>
                <option value="cash">Tiền mặt</option>
                <option value="voucher">Voucher</option>
                <option value="custom">Tùy chỉnh</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="refund-reason"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Lý do hoàn/hủy
              </label>
              <textarea
                id="refund-reason"
                value={refundData.reason}
                onChange={e => onRefundDataChange('reason', e.target.value)}
                placeholder="Khách hủy, Sai hợp đồng, Chưa thanh toán..."
                rows={3}
                className="w-full border border-gray-300 rounded px-3 py-2"
              />
            </div>
          </div>

          <div className="flex items-center justify-end space-x-3 mt-6">
            <Button variant="outline" onClick={onClose}>
              Hủy
            </Button>
            <Button
              variant="destructive"
              onClick={onConfirm}
              disabled={refundData.amount <= 0 || !refundData.reason}
            >
              Xác nhận hoàn tiền
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
