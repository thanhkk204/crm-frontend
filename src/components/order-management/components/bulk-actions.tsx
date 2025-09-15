'use client';

import type {
  BulkOperationType,
  PaymentReminder,
} from '@/types/payment-reminder';
import { Bell, Check, Download, Loader2, Send } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { exportOrdersToExcel } from '@/utils/payment-reminder-utils';

type BulkActionsProps = {
  overdueOrders: PaymentReminder[];
  onBulkOperation: (operation: BulkOperationType) => void;
  isLoading?: boolean;
};

export const BulkActions = ({
  overdueOrders,
  onBulkOperation,
  isLoading = false,
}: BulkActionsProps) => {
  const [isExporting, setIsExporting] = useState(false);

  const handleExportExcel = async () => {
    if (overdueOrders.length === 0) {
      toast.warning('⚠️ Không có dữ liệu để xuất', {
        description: 'Danh sách đơn hàng quá hạn đang trống',
        duration: 3000,
      });
      return;
    }

    setIsExporting(true);
    try {
      await exportOrdersToExcel(overdueOrders, 'don-hang-qua-han.xlsx');
      toast.success(`📊 Đã xuất ${overdueOrders.length} đơn hàng quá hạn`, {
        description: 'File Excel đã được tải xuống thành công',
        duration: 3000,
      });
    } catch (error) {
      console.error('Error exporting to Excel:', error);
      toast.error('❌ Lỗi xuất file Excel', {
        description: 'Không thể xuất dữ liệu. Vui lòng thử lại.',
        duration: 4000,
      });
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">
        Thao tác hàng loạt
      </h3>

      {/* Explanation for Payment Reminders */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
        <div className="flex items-start space-x-3">
          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
            <Bell className="w-4 h-4 text-blue-600" />
          </div>
          <div>
            <h4 className="font-medium text-blue-900 mb-2">
              💡 Về tính năng nhắc thanh toán
            </h4>
            <p className="text-sm text-blue-800 leading-relaxed">
              Khi gửi nhắc thanh toán, hệ thống sẽ tự động gửi thông báo đến
              {' '}
              <strong>cả hai bên</strong>
              :
            </p>
            <ul className="text-sm text-blue-800 mt-2 space-y-1 ml-4">
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                <span>
                  <strong>Khách hàng:</strong>
                  {' '}
                  Nhận email/SMS nhắc thanh toán
                  với chi tiết đơn hàng và hướng dẫn thanh toán
                </span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                <span>
                  <strong>Người phụ trách:</strong>
                  {' '}
                  Nhận thông báo để theo dõi
                  và liên hệ khách hàng nếu cần
                </span>
              </li>
            </ul>
            <div className="mt-2 text-xs text-blue-700 bg-blue-100 rounded px-2 py-1 inline-block">
              ⏰ Lưu ý: Tránh gửi nhắc liên tục để không làm phiền khách hàng
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => onBulkOperation('send_reminder')}
          disabled={isLoading || overdueOrders.length === 0}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
          title="Gửi nhắc thanh toán cho khách hàng và thông báo cho người phụ trách"
        >
          <Send className="w-4 h-4" />
          <span>Gửi nhắc thanh toán tất cả</span>
        </button>
        <button
          onClick={() => onBulkOperation('mark_paid')}
          disabled={isLoading || overdueOrders.length === 0}
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
        >
          <Check className="w-4 h-4" />
          <span>Đánh dấu đã thanh toán</span>
        </button>
        <button
          onClick={handleExportExcel}
          disabled={isLoading || overdueOrders.length === 0 || isExporting}
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
        >
          {isExporting
            ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              )
            : (
                <Download className="w-4 h-4" />
              )}
          <span>{isExporting ? 'Đang xuất...' : 'Xuất Excel quá hạn'}</span>
        </button>
      </div>
    </div>
  );
};
