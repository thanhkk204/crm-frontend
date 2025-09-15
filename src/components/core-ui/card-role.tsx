import type { FC } from 'react';
import { cn } from '@/utils/cn';
import { IconDotsVertical, IconUsers } from '@tabler/icons-react';
import { Card } from '../shadcn-ui/card';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../shadcn-ui/dropdown-menu';
import HoverItem from '../ui/hover-item';

type CardRoleProps = {
  title?: string;
  description?: string;
  status?: boolean;
  countMember?: number;
  isEditable?: boolean;
  onEditAction?: () => void;
  onDeleteAction?: () => void;
};

const CardRole: FC<CardRoleProps> = ({
  title,
  description,
  countMember = 0,
  isEditable,
  onEditAction,
  onDeleteAction,
}) => {
  return (
    <Card className="p-6 space-y-4 relative">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-semibold text-lg">{title}</h3>
          <p className="text-sm text-gray-600 mt-1">{description}</p>
        </div>
        {isEditable && (
          <DropdownMenu modal={false}>
            <DropdownMenuTrigger>
              <HoverItem>
                <IconDotsVertical
                  className={cn(isEditable && 'opacity-50')}
                  size={20}
                />
              </HoverItem>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem
                onClick={onEditAction}
              >
                Chỉnh sửa
              </DropdownMenuItem>

              <DropdownMenuItem
                className="cursor-pointer data-[highlighted]:text-red-600 data-[highlighted]:bg-red-500/15"
                onClick={onDeleteAction}
              >
                Xóa
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

        )}

      </div>

      <div className="space-y-3">
        {/* <div>
          <h4 className="font-medium text-sm mb-2">Quyền hạn:</h4>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="flex justify-between">
              <span>Leads:</span>
              <span className="px-2 py-1 rounded text-xs bg-green-100 text-green-800">
                Tất cả

              </span>
            </div>
            <div className="flex justify-between">
              <span>Deals:</span>
              <span className="px-2 py-1 rounded text-xs bg-blue-100 text-blue-800">
                Tất cả
              </span>
            </div>
            <div className="flex justify-between">
              <span>Khách hàng:</span>
              <span className="px-2 py-1 rounded text-xs bg-blue-100 text-blue-800">
                Tất cả
              </span>
            </div>
            <div className="flex justify-between">
              <span>Báo cáo:</span>
              <span className="px-2 py-1 rounded text-xs bg-blue-100 text-blue-800">
                Tất cả
              </span>
            </div>
          </div>
        </div> */}

        <div>
          <h4 className="font-medium text-sm mb-1">Phòng ban:</h4>
          <p className="text-sm text-gray-600">Phòng ban</p>
        </div>

        <div>
          <h4 className="font-medium text-sm mb-1">Nhóm:</h4>
          <p className="text-sm text-gray-600">Tên nhóm</p>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t">
        <div className="flex items-center space-x-2">
          <IconUsers size={16} />
          <span className="text-sm text-gray-600">
            {countMember}
            {' '}
            người dùng
          </span>
        </div>
      </div>
    </Card>
  );
};

export default CardRole;
