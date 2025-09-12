/* eslint-disable style/indent */
import type { TColumnsTable } from '@/components/react-table-grid-custom/types';
import type { IColumnTask } from '@/types/columns/task';
import BadgeUrgent from '@/components/core-ui/badge-urgent';
import TitleWithDescription from '@/components/design/title-with-description';
import { Progress } from '@/components/shadcn-ui/progress';
import ActionDelete from '@/components/table-actions/action-delete';
import ActionEdit from '@/components/table-actions/action-edit';
import ActionEye from '@/components/table-actions/action-eye';
import ActionWapper from '@/components/table-actions/action-wapper';
import AvatarChip from '@/components/ui/avatar-chip';
import { getValueTask } from '@/utils/clients/get-value-task';
import { cn } from '@/utils/cn';
import { formatDate, isBeforeDate } from '@/utils/date/date';
import { joinFullName } from '@/utils/functions';
import { IconAlertSquareRounded } from '@tabler/icons-react';
import {
  optionsTaskPriority,
  optionsTaskStatus,
  optionsTaskType,
} from '../options/task';

export const columnTableTask = ({
  handleDelete,
  handleForm,
  handleFormView,
}: IColumnTask): TColumnsTable<any> => [
    {
      name: 'Công việc',
      key: 'name',
      width: 300,
      renderCell: ({
        row: {
          node: { title, body },
        },
      }) => {
        return (
          <TitleWithDescription
            classNameTitle="text-sm"
            title={title}
            description={body ?? '-'}
          />
        );
      },
    },

    {
      name: 'Phân loại',
      key: 'type',
      renderCell: ({
        row: {
          node: { type },
        },
      }) => {
        const currentType = optionsTaskType?.find(opt => opt?.value === type);
        return (
          <BadgeUrgent
            className="w-fit"
            color={currentType?.color as any}
            disableHover
          >
            {currentType?.label}
          </BadgeUrgent>
        );
      },
    },

    {
      name: 'Liên quan',
      key: 'type222',
      renderCell: ({ row: { node } }) => {
        const { title, description } = getValueTask(node);
        return (
          <TitleWithDescription
            title={title}
            classNameTitle="text-sm"
            description={description}
          />
        );
      },
    },

    {
      name: 'Người phụ trách',
      key: 'assignee',
      renderCell: ({
        row: {
          node: { assignee },
        },
      }) => {
        const fullName = joinFullName(assignee);
        return (
          <div>
            {fullName ? <AvatarChip name={joinFullName(assignee)} /> : '-'}
          </div>
        );
      },
    },

    {
      name: 'Thời hạn',
      key: 'dueAt',
      renderCell: ({
        row: {
          node: { dueAt },
        },
      }) => {
        const isBefore = dueAt ? isBeforeDate(dueAt, new Date()) : false;
        return (
          <div className={cn('flex flex-col gap-[2px]')}>
            <span className={cn('font-semibold', isBefore && 'text-red-500')}>
              {dueAt ? formatDate(dueAt) : '-'}
            </span>
            <span className="text-gray-400">{dueAt ? formatDate(dueAt, 'HH:mm') : ''}</span>
            {isBefore && (
              <div className="flex items-center gap-1 text-red-500">
                <IconAlertSquareRounded size={14} />
                <span className="text-xs">Quá hạn</span>
              </div>
            )}
          </div>
        );
      },
    },

    {
      name: 'Ưu tiên',
      key: 'priority',
      renderCell: ({
        row: {
          node: { priority },
        },
      }) => {
        const currentPriority = optionsTaskPriority?.find(
          opt => opt?.value === priority,
        );
        return (
          <BadgeUrgent
            className="w-fit"
            color={currentPriority?.color as any}
            disableHover
          >
            {currentPriority?.label}
          </BadgeUrgent>
        );
      },
    },

    {
      name: 'Tiến độ',
      key: 'progress',
      renderCell: ({ row: { progress = 0 } }) => {
        return (
          <div>
            <div className="flex items-center justify-between gap-5 text-gray-600">
              <span>Tiến độ</span>
              <span>
                {progress}
                %
              </span>
            </div>
            <Progress value={progress} />
          </div>
        );
      },
    },

    {
      name: 'Trạng thái',
      key: 'status',
      renderCell: ({
        row: {
          node: { status },
        },
      }) => {
        const currentType = optionsTaskStatus?.find(
          opt => opt?.value === status,
        );
        return (
          <BadgeUrgent
            className="w-fit"
            color={currentType?.color as any}
            disableHover
          >
            {currentType?.label}
          </BadgeUrgent>
        );
      },
    },

    {
      name: 'Tags',
      key: 'tags',
      renderCell: () => {
        return (
          <div>
            -
          </div>
        );
      },
    },

    {
      name: 'Ngày tạo',
      key: 'createdAt',
      renderCell: ({
        row: {
          node: { createdAt },
        },
      }) => {
        return (
          <div className="flex flex-col gap-1">
            <span className={cn('font-semibold')}>{formatDate(createdAt)}</span>
            <span className="text-gray-400">
              {formatDate(createdAt, 'HH:mm')}
            </span>
          </div>
        );
      },
    },

    {
      name: 'Hành động',
      key: 'actions',
      maxWidth: 200,
      width: 200,
      renderCell: ({ row }) => {
        const id = row?.node?.id;
        return (
          <ActionWapper>
            <ActionEye values={row?.node} onClick={handleFormView} />
            <ActionEdit values={row?.node} onClick={handleForm} />
            <ActionDelete values={id as string} onClick={handleDelete} />
          </ActionWapper>
        );
      },
    },
  ];
