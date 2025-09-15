/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
'use client';
import type { TaskPriorityEnum, TaskStatusEnum } from '@/generated/graphql';
import type { FC } from 'react';
import TitleWithDescription from '@/components/design/title-with-description';
import { SelectDisplay } from '@/components/settings/fields/display/select-display';
import { Skeleton } from '@/components/shadcn-ui/skeleton';
import { optionsTaskPriority, optionsTaskStatus } from '@/configs/options/task';
import { formatDate } from '@/utils/date/date';
import { IconClock, IconUser } from '@tabler/icons-react';

type RecentTaskProps = {
  title?: string;
  description?: string;
  dueDate?: Date | string;
  assigneeName?: string;
  priority?: TaskPriorityEnum | null;
  status?: TaskStatusEnum | null;
  isSkeleton?: boolean;
  onClickAction?: () => void;
};

const RecentTask: FC<RecentTaskProps> = ({
  description,
  title,
  dueDate,
  assigneeName,
  priority,
  status,
  isSkeleton,
  onClickAction,
}) => {
  const currentPriority = optionsTaskPriority?.find(
    opt => opt?.value === priority,
  );
  const currentStatus = optionsTaskStatus?.find(opt => opt?.value === status);
  return (
    <div
      className="p-4 hover:bg-gray-50 cursor-pointer transition-colors"
      onClick={onClickAction}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <>
            {!isSkeleton && (
              <TitleWithDescription
                title={title}
                description={description}
                classNameTitle="text-sm"
              />
            )}

            {isSkeleton && (
              <div className="flex flex-col gap-[2px]">
                <Skeleton className="h-4 w-5/6" />
                <Skeleton className="h-2 w-1/4" />
              </div>
            )}
          </>

          <div className="mt-2 flex items-center space-x-3 text-xs text-gray-500">
            <span className="flex items-center space-x-1">
              <IconClock className="w-3 h-3" />
              {!isSkeleton && (
                <span>{dueDate ? formatDate(dueDate) : '-'}</span>
              )}
              {isSkeleton && <Skeleton className="h-3 w-24" />}
            </span>

            <span className="flex items-center space-x-1">
              <IconUser className="w-3 h-3" />
              {!isSkeleton && (
                <span className="truncate">{assigneeName ?? '-'}</span>
              )}
              {isSkeleton && <Skeleton className="h-3 w-28" />}
            </span>
          </div>
        </div>

        <div className="flex flex-col items-end gap-1 [&>*]:rounded-full">
          <SelectDisplay
            color={currentPriority?.color}
            label={currentPriority?.label ?? ''}
          />
          <SelectDisplay
            color={currentStatus?.color}
            label={currentStatus?.label ?? ''}
          />
        </div>
      </div>
    </div>
  );
};

export default RecentTask;
