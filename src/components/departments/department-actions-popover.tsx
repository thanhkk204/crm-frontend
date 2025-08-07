'use client';

import { Button } from '@/components/shadcn-ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/shadcn-ui/popover';
import {
  IconDots,
  IconEdit,
  IconEye,
  IconTrash,
  IconUserPlus,
} from '@tabler/icons-react';
import { useState } from 'react';

type DepartmentActionsPopoverProps = {
  department: any;
  onViewDetails?: (department: any) => void;
  onEdit?: (department: any) => void;
  onDelete?: (department: any) => void;
  onViewEmployees?: (department: any) => void;
  onAddEmployee?: (department: any) => void;
  onManageSettings?: (department: any) => void;
};

const DepartmentActionsPopover = ({
  department,
  onViewDetails,
  onEdit,
  onDelete,
  onAddEmployee,
}: DepartmentActionsPopoverProps) => {
  const [open, setOpen] = useState(false);

  const handleAction = (action: () => void) => {
    action();
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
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

          <button
            onClick={() => handleAction(() => onViewDetails?.(department))}
            className="flex items-center w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <IconEye size={16} className="mr-3 text-gray-500" />
            Xem chi tiết
          </button>

          <button
            onClick={() => handleAction(() => onEdit?.(department))}
            className="flex items-center w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <IconEdit size={16} className="mr-3 text-gray-500" />
            Chỉnh sửa
          </button>

          {/* Divider */}
          <div className="border-t border-gray-200 my-2" />

          {/* Quản lý nhân viên */}
          <div className="px-3 py-1">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
              Quản lý nhân viên
            </p>
          </div>
          <button
            onClick={() => handleAction(() => onAddEmployee?.(department))}
            className="flex items-center w-full px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <IconUserPlus size={16} className="mr-3 text-gray-500" />
            Thêm nhân viên
          </button>

          {/* Divider */}
          <div className="border-t border-gray-200 my-2" />

          {/* Hành động nguy hiểm */}
          <div className="px-3 py-1">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
              Hành động
            </p>
          </div>

          <button
            onClick={() => handleAction(() => onDelete?.(department))}
            className="flex items-center w-full px-3 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
          >
            <IconTrash size={16} className="mr-3 text-red-500" />
            Xóa phòng ban
          </button>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default DepartmentActionsPopover;
