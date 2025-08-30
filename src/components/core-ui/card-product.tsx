'use client';
import BadgeStatus from '@/components/ui/badge-status';
import { cn } from '@/utils/cn';
import { numberMoneyVND } from '@/utils/functions';
import { IconDots, IconEdit, IconTrash } from '@tabler/icons-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../shadcn-ui/dropdown-menu';
import { Skeleton } from '../shadcn-ui/skeleton';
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
  isSkeleton?: boolean;
};

export const CardProduct = ({
  name,
  description,
  status,
  price,
  onDeleteAction,
  onEditAction,
  isSkeleton,
}: ProductRow) => (
  <div className="bg-white rounded-xl p-5 shadow flex flex-col gap-2 min-w-[320px] relative">
    <div className="flex items-center justify-between gap-1">
      <div
        className={cn(
          'flex items-center justify-between gap-2',
          isSkeleton && 'w-full',
        )}
      >
        {!isSkeleton && (
          <>
            <span className="font-bold text-lg">{name}</span>
            <BadgeStatus color={status?.color as any}>
              {status?.label}
            </BadgeStatus>
          </>
        )}
        {isSkeleton && <Skeleton className="w-[60%] h-7" />}
      </div>

      {!isSkeleton && (
        <DropdownMenu modal={false}>
          <DropdownMenuTrigger asChild>
            <div>
              <HoverItem className="p-1 rounded-md">
                <IconDots size={20} />
              </HoverItem>
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem className="cursor-pointer" onClick={onEditAction}>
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
      )}
    </div>
    {!isSkeleton && (
      <div className="text-sm text-muted-foreground">{description}</div>
    )}
    {isSkeleton && <Skeleton className="w-full h-4" />}

    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-500">Giá sản phẩm:</span>
        <span className="font-medium text-blue-600">
          {!isSkeleton && (
            <>
              {numberMoneyVND(price ?? 0)}
              ₫
            </>
          )}
          {isSkeleton && <Skeleton className="w-16 h-4" />}
        </span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-500">Ngày tạo:</span>
        {!isSkeleton && <span className="font-medium">1/1/2023</span>}
        {isSkeleton && <Skeleton className="w-20 h-4" />}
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
