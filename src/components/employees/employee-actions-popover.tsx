'use client';

import { Button } from '@/components/shadcn-ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/shadcn-ui/popover';
import {
  IconBuilding,
  IconCalendar,
  IconCurrencyDollar,
  IconDots,
  IconEdit,
  IconEye,
  IconRefresh,
  IconTrash,
  IconUserCheck,
} from '@tabler/icons-react';
import { useState } from 'react';
import { RiShieldKeyholeLine } from 'react-icons/ri';

type EmployeeActionsPopoverProps = {
  employee: any;
  onViewDetails?: (employee: any) => void;
  onEdit?: (employee: any) => void;
  onDelete?: (employee: any) => void;
  onTransferPosition?: (employee: any) => void;
  onTransferDepartment?: (employee: any) => void;
  onChangeStatus?: (employee: any) => void;
  onUpdateOfficialDate?: (employee: any) => void;
  onAdjustSalary?: (employee: any) => void;
  onGiveLogInPermisstion?: (employee: any) => void;
  // Loading states for individual operations
  isDeleting?: boolean;
  isUpdating?: boolean;
};

const EmployeeActionsPopover = ({
  employee,
  onViewDetails,
  onEdit,
  onDelete,
  onTransferPosition,
  onTransferDepartment,
  onChangeStatus,
  onUpdateOfficialDate,
  onAdjustSalary,
  onGiveLogInPermisstion,
  isDeleting = false,
  isUpdating = false,
}: EmployeeActionsPopoverProps) => {
  const [open, setOpen] = useState(false);
  const handleAction = (action: () => void) => {
    action();
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="secondary"
          size="sm"
          className="h-8 w-8 p-0 hover:bg-gray-100"
        >
          <IconDots size={16} className="text-gray-500" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-56 p-0" align="end">
        <div className="py-2">
          {/* Thông tin */}
          <div className="px-3 py-1">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
              Thông tin
            </p>
          </div>

          <Button
            type="button"
            variant="secondary"
            onClick={() => handleAction(() => onViewDetails?.(employee))}
            className="flex items-center w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <IconEye size={16} className="mr-3 text-gray-500" />
            Xem chi tiết
          </Button>

          <Button
            variant="secondary"
            type="button"
            onClick={() => handleAction(() => onEdit?.(employee))}
            disabled={isUpdating || isDeleting}
            className={`flex items-center w-full px-3 py-2 text-sm transition-colors ${
              isUpdating || isDeleting
                ? 'text-gray-400 cursor-not-allowed bg-gray-50'
                : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            {isUpdating
              ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-400 mr-3"></div>
                    Đang cập nhật...
                  </>
                )
              : (
                  <>
                    <IconEdit size={16} className="mr-3 text-gray-500" />
                    Chỉnh sửa
                  </>
                )}
          </Button>

          {/* Divider */}
          <div className="border-t border-gray-200 my-2" />

          {/* Thao tác nhanh */}
          <div className="px-3 py-1">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
              Thao tác nhanh
            </p>
          </div>

          <Button
            variant="secondary"
            onClick={() => handleAction(() => onGiveLogInPermisstion?.(employee))}
            className="flex items-center w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <RiShieldKeyholeLine size={16} className="mr-3 text-gray-500" />
            Cấp quyền đăng nhập
          </Button>

          <Button
            variant="secondary"
            onClick={() => handleAction(() => onTransferPosition?.(employee))}
            className="flex items-center w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <IconUserCheck size={16} className="mr-3 text-gray-500" />
            Chuyển vị trí
          </Button>

          <Button
            variant="secondary"
            onClick={() => handleAction(() => onTransferDepartment?.(employee))}
            className="flex items-center w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <IconBuilding size={16} className="mr-3 text-gray-500" />
            Chuyển phòng ban
          </Button>

          <Button
            variant="secondary"
            onClick={() => handleAction(() => onChangeStatus?.(employee))}
            className="flex items-center w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <IconRefresh size={16} className="mr-3 text-gray-500" />
            Thay đổi trạng thái
          </Button>

          <Button
            variant="secondary"
            onClick={() => handleAction(() => onUpdateOfficialDate?.(employee))}
            className="flex items-center w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <IconCalendar size={16} className="mr-3 text-gray-500" />
            Cập nhật ngày chính thức
          </Button>

          <Button
            variant="secondary"
            onClick={() => handleAction(() => onAdjustSalary?.(employee))}
            className="flex items-center w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <IconCurrencyDollar size={16} className="mr-3 text-gray-500" />
            Điều chỉnh lương
          </Button>

          {/* Divider */}
          <div className="border-t border-gray-200 my-2" />

          {/* Thao tác nguy hiểm */}
          <div className="px-3 py-1">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
              Thao tác nguy hiểm
            </p>
          </div>

          <Button
            variant="secondary"
            type="button"
            onClick={() => handleAction(() => onDelete?.(employee))}
            disabled={isDeleting || isUpdating}
            className={`flex items-center w-full px-3 py-2 text-sm transition-colors ${
              isDeleting || isUpdating
                ? 'text-gray-400 cursor-not-allowed bg-gray-50'
                : 'text-red-600 hover:bg-red-50'
            }`}
          >
            {isDeleting
              ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-red-400 mr-3"></div>
                    Đang xóa...
                  </>
                )
              : (
                  <>
                    <IconTrash size={16} className="mr-3 text-red-500" />
                    Xóa nhân viên
                  </>
                )}
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default EmployeeActionsPopover;
