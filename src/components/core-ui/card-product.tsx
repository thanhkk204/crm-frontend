'use client';
import BadgeStatus from '@/components/ui/badge-status';
import { numberMoneyVND } from '@/utils/functions';
import { IconDots, IconEdit, IconTrash } from '@tabler/icons-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../shadcn-ui/dropdown-menu';
import HoverItem from '../ui/hover-item';

export type ProductRow = {
  name?: string;
  description?: string;
  price?: string;
  profit?: string;
  stock?: number;
  sold?: number;
  category?: string;
  status?: { label: string; color: string };
  onDeleteAction?: () => void;
  onEditAction?: () => void;
};

export const CardProduct = ({
  name,
  description,
  status,
  price,
  onDeleteAction,
  onEditAction,
}: ProductRow) => (
  <div className="bg-white rounded-xl p-5 shadow flex flex-col gap-2 min-w-[320px] relative">
    <div className="flex items-center justify-between gap-1">
      <div className="flex items-center justify-between gap-2">
        <span className="font-bold text-lg">{name}</span>
        <BadgeStatus color={status?.color as any}>{status?.label}</BadgeStatus>
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <div>
            <HoverItem className="p-1 rounded-md">
              <IconDots size={20} />
            </HoverItem>
          </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem
            className="cursor-pointer"
            onClick={onEditAction}
          >
            <IconEdit />
            <span>Chỉnh sửa</span>
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={onDeleteAction}
            className="cursor-pointer data-[highlighted]:text-red-600 data-[highlighted]:bg-red-500/15"
          >
            <IconTrash />
            <span>Xóa</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
    <div className="text-sm text-muted-foreground">{description}</div>
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-500">Giá sản phẩm:</span>
        <span className="font-medium text-blue-600">
          {numberMoneyVND(price ?? 0)}
          ₫
        </span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-500">Ngày tạo:</span>
        <span className="font-medium">1/1/2023</span>
      </div>
    </div>
    {/* <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
      <span>
        <span className="inline-block px-2 py-1 rounded bg-gray-100">{category}</span>
      </span>
      <div className="flex gap-2">
        <Eye size={16} className="cursor-pointer" />
        <Pencil size={16} className="cursor-pointer" />
      </div>
    </div> */}
  </div>
);
