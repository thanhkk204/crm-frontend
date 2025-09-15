'use client';

import { IconAlertTriangle } from '@tabler/icons-react';
import { Button } from '@/components/shadcn-ui/button';
import {
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  NonModalDialog,
} from '@/components/shadcn-ui/dialog';

type DeleteDepartmentDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  loading?: boolean;
  department?: {
    id: string;
    name: string;
    employeeCount?: number;
  };
};

const DeleteDepartmentDialog = ({
  open,
  onOpenChange,
  onConfirm,
  loading = false,
  department,
}: DeleteDepartmentDialogProps) => {
  if (!department) {
    return null;
  }

  const handleConfirm = () => {
    onConfirm();
  };

  const handleCancel = () => {
    onOpenChange(false);
  };

  return (
    <NonModalDialog open={open} onOpenChange={onOpenChange} modal={false}>
      <DialogContent className="max-w-lg px-6">
        <DialogHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
              <IconAlertTriangle size={20} className="text-red-600" />
            </div>
            <DialogTitle className="text-lg font-semibold text-gray-900">
              Xác nhận xóa phòng ban
            </DialogTitle>
          </div>
        </DialogHeader>

        <div className="space-y-4">
          <DialogBody>
            {/* Warning Message */}
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-3">
              <p className="text-sm text-red-800">
                Bạn có chắc chắn muốn xóa phòng ban
                {' '}
                <strong>
                  "
                  {department.name}
                  "
                </strong>
                {' '}
                không?
              </p>
            </div>
            {/* Employee Warning */}
            {department.employeeCount && department.employeeCount > 0 && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-3">
                <div className="flex items-start space-x-2">
                  <IconAlertTriangle
                    size={16}
                    className="text-yellow-600 mt-0.5"
                  />
                  <div className="text-sm text-yellow-800">
                    <p className="font-medium">Cảnh báo:</p>
                    <p>
                      Phòng ban này hiện có
                      {' '}
                      <strong>
                        {department.employeeCount}
                        {' '}
                        nhân viên
                      </strong>
                      .
                      Việc xóa phòng ban có thể ảnh hưởng đến dữ liệu nhân viên.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Consequences */}
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-900">
                Hành động này sẽ:
              </p>
              <ul className="text-sm text-gray-600 space-y-1 ml-4">
                <li>• Xóa vĩnh viễn phòng ban khỏi hệ thống</li>
                <li>
                  • Có thể ảnh hưởng đến dữ liệu nhân viên thuộc phòng ban này
                </li>
                <li>• Không thể hoàn tác sau khi thực hiện</li>
              </ul>
            </div>
          </DialogBody>
          {/* Action Buttons */}
          <DialogFooter>
            <div className="flex justify-end gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={handleCancel}
                disabled={loading}
                className="px-6"
              >
                Hủy
              </Button>
              <Button
                type="button"
                variant="destructive"
                onClick={handleConfirm}
                disabled={loading}
                className="px-6 bg-red-600 hover:bg-red-700"
              >
                {loading ? 'Đang xóa...' : 'Xóa phòng ban'}
              </Button>
            </div>
          </DialogFooter>
        </div>
      </DialogContent>
    </NonModalDialog>
  );
};

export default DeleteDepartmentDialog;
