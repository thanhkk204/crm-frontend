'use client';
import type { Department, Employee } from '@/generated/graphql';
import BadgeStatus from '@/components/ui/badge-status';
import { TeamStatusEnum } from '@/generated/graphql';
import { cn } from '@/utils/cn';
import { joinFullName } from '@/utils/functions';
import { IconDots, IconEdit, IconTrash } from '@tabler/icons-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '../shadcn-ui/dropdown-menu';
import { Skeleton } from '../shadcn-ui/skeleton';
import HoverItem from '../ui/hover-item';

export type TeamRow = {
  name?: string;
  description?: string;
  status?: string;
  onDeleteAction?: () => void;
  onEditAction?: () => void;
  isSkeleton?: boolean;

  department?: Department | null;
  leader?: Employee | null;
  memberCount?: number | null;
};

export const CardTeam = ({
  name,
  description,
  status,
  onDeleteAction,
  onEditAction,
  isSkeleton,
  department,
  leader,
  memberCount,
}: TeamRow) => {
  const isActive = status === TeamStatusEnum.ACTIVE;

  return (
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
              <BadgeStatus color={isActive ? 'green' : 'red'}>
                {isActive ? 'Hoạt động' : 'Ngừng hoạt động'}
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
        )}
      </div>
      {!isSkeleton && (
        <div className="text-sm text-muted-foreground">{description}</div>
      )}
      {isSkeleton && <Skeleton className="w-full h-4" />}

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500">Phòng ban:</span>
          <span className="font-medium text-blue-600">
            {!isSkeleton && <>{department?.name ?? '-'}</>}
            {isSkeleton && <Skeleton className="w-16 h-4" />}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500">Trưởng nhóm:</span>
          {!isSkeleton && (
            <span className="font-medium">
              {leader
                ? joinFullName({
                    name: {
                      firstName: leader?.firstName ?? '',
                      lastName: leader?.lastName ?? '',
                    },
                  })
                : '-'}
            </span>
          )}
          {isSkeleton && <Skeleton className="w-20 h-4" />}
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-500">Số thành viên:</span>
          {!isSkeleton && (
            <span className="font-medium">{memberCount ?? 0}</span>
          )}
          {isSkeleton && <Skeleton className="w-20 h-4" />}
        </div>
      </div>
    </div>
  );
};
