'use client';

import { FiAlertTriangle, FiCheck, FiDownload, FiSend } from 'react-icons/fi';
import { Alert, AlertDescription } from '@/components/shadcn-ui/alert';
import { Button } from '@/components/shadcn-ui/button';

export default function BulkActionsAlert() {
  return (
    <Alert className="mb-6 border-blue-200 bg-blue-50">
      <FiAlertTriangle className="h-4 w-4 text-blue-600" />
      <AlertDescription className="flex items-center justify-between w-full">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-blue-800">
              Thao tác hàng loạt
            </span>
          </div>
          <div className="text-sm text-blue-700">
            Khi gửi nhắc thanh toán, hệ thống sẽ tự động gửi thông báo đến
            {' '}
            <span className="font-semibold">cả hai bên</span>
            :
          </div>
          <ul className="text-sm text-blue-700 ml-4 space-y-1">
            <li className="flex items-start gap-2">
              <span className="text-blue-600">•</span>
              <span>
                <strong>Khách hàng:</strong>
                {' '}
                Nhận email/SMS nhắc thanh toán với
                chi tiết đơn hàng và hướng dẫn thanh toán
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600">•</span>
              <span>
                <strong>Người phụ trách:</strong>
                {' '}
                Nhận thông báo về việc gửi và
                liên hệ khách hàng nếu cần
              </span>
            </li>
          </ul>
          <div className="flex items-start gap-2 text-xs text-blue-700 mt-3 p-3 bg-blue-100 rounded-md border-l-4 border-blue-400">
            <span className="text-blue-500 mt-0.5 text-sm">📝</span>
            <span className="font-medium">
              <strong className="text-blue-800">Lưu ý:</strong>
              {' '}
              Trạng gửi nhắc
              lần này có để thông qua hệ thống khách hàng
            </span>
          </div>
        </div>
      </AlertDescription>

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-blue-200">
        <Button
          className="bg-blue-600 hover:bg-blue-700 text-white flex items-center gap-2"
          onClick={() => {
            // TODO: Implement send reminders logic
          }}
        >
          <FiSend className="w-4 h-4" />
          Gửi nhắc thanh toán tất cả
        </Button>

        <Button
          className="bg-green-600 hover:bg-green-700 text-white flex items-center gap-2"
          onClick={() => {
            // TODO: Implement mark as paid logic
          }}
        >
          <FiCheck className="w-4 h-4" />
          Đánh dấu đã thanh toán
        </Button>

        <Button
          variant="destructive"
          className="flex items-center gap-2"
          onClick={() => {
            // TODO: Implement export logic
          }}
        >
          <FiDownload className="w-4 h-4" />
          Xuất danh sách quá hạn
        </Button>
      </div>
    </Alert>
  );
}
