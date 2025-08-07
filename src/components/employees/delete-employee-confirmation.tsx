'use client';

import { AlertDialog, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/shadcn-ui/alert-dialog';
import { Button } from '@/components/shadcn-ui/button';
import { AlertTriangle } from 'lucide-react';

type DeleteEmployeeConfirmationProps = {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  employee: {
    id: string;
    firstName?: string;
    lastName?: string;
    email?: string;
    employeeCode?: string;
  } | null;
  loading?: boolean;
};

export function DeleteEmployeeConfirmation({
  isOpen,
  onClose,
  onConfirm,
  employee,
  loading = false,
}: DeleteEmployeeConfirmationProps) {
  const handleOpenChange = (open: boolean) => {
    if (!open && !loading) {
      onClose();
    }
  };

  const employeeName = employee
    ? `${employee.firstName || ''} ${employee.lastName || ''}`.trim() || employee.employeeCode || 'Nhân viên'
    : 'Nhân viên';

  return (
    <AlertDialog open={isOpen} onOpenChange={handleOpenChange}>
      <AlertDialogContent className="sm:max-w-md">
        <AlertDialogHeader>
          <AlertDialogTitle className="flex items-center gap-2 text-red-600">
            <AlertTriangle className="h-5 w-5" />
            Xác nhận xóa nhân viên
          </AlertDialogTitle>
          <AlertDialogDescription className="text-gray-600">
            Bạn có chắc chắn muốn xóa nhân viên
            <span className="font-medium text-gray-900">
              {' '}
              "
              {employeeName}
              "
            </span>
            ?
            <br />
            <br />
            <span className="text-red-600 font-medium">
              Hành động này không thể hoàn tác.
            </span>
            {' '}
            Tất cả dữ liệu liên quan đến nhân viên này sẽ bị xóa vĩnh viễn.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="sm:justify-end gap-2 mt-4">
          <Button
            variant="outline"
            onClick={onClose}
            disabled={loading}
          >
            Hủy
          </Button>
          <Button
            variant="destructive"
            onClick={onConfirm}
            disabled={loading}
            className="min-w-[100px]"
          >
            {loading ? 'Đang xóa...' : 'Xóa nhân viên'}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
