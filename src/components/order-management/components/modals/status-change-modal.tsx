'use client';

import { Button } from '../ui/button';

type StatusChangeModalProps = {
  isOpen: boolean;
  statusChange: {
    newStatus: string;
    reason: string;
  };
  onStatusChange: (field: 'newStatus' | 'reason', value: string) => void;
  onClose: () => void;
  onConfirm: () => void;
};

export const StatusChangeModal = ({
  isOpen,
  statusChange,
  onStatusChange,
  onClose,
  onConfirm,
}: StatusChangeModalProps) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-60">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
        <div className="p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">
            Cập nhật trạng thái
          </h3>

          <div className="space-y-4">
            <div>
              <label
                htmlFor="status-select"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Trạng thái mới
              </label>
              <select
                id="status-select"
                value={statusChange.newStatus}
                onChange={e => onStatusChange('newStatus', e.target.value)}
                className="w-full border border-gray-300 rounded px-3 py-2"
              >
                <option value="">Chọn trạng thái</option>
                <option value="PENDING">Chờ xác nhận</option>
                <option value="CONFIRMED">Đã xác nhận</option>
                <option value="PROCESSING">Đang xử lý</option>
                <option value="COMPLETED">Hoàn thành</option>
                <option value="CANCELLED">Đã hủy</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="status-reason"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Lý do thay đổi
              </label>
              <textarea
                id="status-reason"
                value={statusChange.reason}
                onChange={e => onStatusChange('reason', e.target.value)}
                placeholder="Nhập lý do thay đổi trạng thái..."
                rows={3}
                className="w-full border border-gray-300 rounded px-3 py-2"
              />
            </div>
          </div>

          <div className="flex items-center justify-end space-x-3 mt-6">
            <Button variant="outline" onClick={onClose}>
              Hủy
            </Button>
            <Button onClick={onConfirm} disabled={!statusChange.newStatus}>
              Cập nhật
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
