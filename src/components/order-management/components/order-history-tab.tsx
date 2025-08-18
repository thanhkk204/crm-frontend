'use client';

import { History } from 'lucide-react';

type OrderHistoryTabProps = {
  orderDetails: any;
};

export const OrderHistoryTab = ({ orderDetails }: OrderHistoryTabProps) => {
  return (
    <div className="space-y-4 p-6">
      <h3 className="text-lg font-medium text-gray-900">Lịch sử thay đổi</h3>

      <div className="space-y-3">
        {orderDetails.history.map((entry: any) => (
          <div key={entry.id} className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <History className="w-4 h-4 text-blue-600" />
              </div>
              <div className="flex-1">
                <div className="font-medium text-gray-900">
                  {entry.action === 'created' && 'Tạo đơn hàng'}
                  {entry.action === 'status_changed' && 'Thay đổi trạng thái'}
                  {entry.action === 'invoice_added' && 'Gắn hóa đơn'}
                  {entry.action === 'note_added' && 'Thêm ghi chú'}
                  {entry.action === 'refunded' && 'Hoàn tiền'}
                  {entry.action === 'cancelled' && 'Hủy đơn'}
                </div>
                {entry.oldValue && entry.newValue && (
                  <div className="text-sm text-gray-600">
                    Từ "
                    {entry.oldValue}
                    " thành "
                    {entry.newValue}
                    "
                  </div>
                )}
                {entry.reason && (
                  <div className="text-sm text-gray-600">
                    Lý do:
                    {' '}
                    {entry.reason}
                  </div>
                )}
                {entry.details && (
                  <div className="text-sm text-gray-600">{entry.details}</div>
                )}
                <div className="text-xs text-gray-500 mt-1">
                  {entry.performedBy}
                  {' '}
                  •
                  {new Date(entry.timestamp).toLocaleString('vi-VN')}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
