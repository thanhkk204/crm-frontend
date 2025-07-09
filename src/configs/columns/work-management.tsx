import type { TColumnsTable } from '@/components/react-table-grid-custom/types';
import ProgressBar from '@/components/design/progress-bar';
import TextDescription from '@/components/design/text-description';
import TitleWithDescription from '@/components/design/title-with-description';

export type WorkManagementRow = {
  name: {
    title: string;
    description: string;
  };
  category: {
    label: string;
    color: string;
  };
  related: {
    name: string;
    type: string;
    phone?: string;
  };
  assignee: {
    name: string;
    team: string;
  };
  deadline: {
    date: string;
    time: string;
    overdue: boolean;
  };
  priority: string;
  progress: number;
  status: {
    label: string;
    color: string;
  };
  tags: Array<{
    label: string;
    color: string;
  }>;
  createdAt: {
    date: string;
    time: string;
    by: string;
  };
  actions: Record<string, unknown>;
};

export const columnTableWorkManagement = (): TColumnsTable<WorkManagementRow> => {
  return [
    {
      key: 'name',
      name: 'CÔNG VIỆC',
      renderCell: ({ row: { name: { description, title } } }) => {
        return (
          <TitleWithDescription
            title={title}
            description={description}
            classNameTitle="text-sm"
            classNameHeader="[&>p]:text-xs"
          />
        );
      },
    },
    {
      key: 'category',
      name: 'PHÂN LOẠI',
      renderCell: ({ row: { category: { label } } }) => {
        return <span className="px-2 py-1 text-xs font-medium rounded-full border bg-green-100 text-green-800 border-green-200">{label}</span>;
      },
    },
    {
      key: 'related',
      name: 'LIÊN QUAN',
      renderCell: ({ row: { related } }) => {
        return (
          <TitleWithDescription
            title={related?.name}
            description={related?.phone || related?.type}
            classNameTitle="text-sm"
            classNameHeader="[&>p]:text-xs"
          />
        );
      },
    },
    {
      key: 'assignee',
      name: 'NGƯỜI PHỤ TRÁCH',
      renderCell: ({ row: { assignee: { name, team } } }) => {
        return (
          <TitleWithDescription
            title={name}
            description={team}
            classNameTitle="text-sm"
            classNameHeader="[&>p]:text-xs"
          />
        );
      },
    },
    {
      key: 'deadline',
      name: 'THỜI HẠN',
      renderCell: ({ row: { deadline } }) => {
        return (
          <TitleWithDescription
            title={deadline?.date}
            description={deadline?.time}
            classNameTitle="text-sm"
            classNameHeader="[&>p]:text-xs"
          />
        );
      },
    },
    {
      key: 'priority',
      name: 'ƯU TIÊN',
      renderCell: ({ row: { priority } }) => {
        return <span className="px-2 py-1 text-xs font-medium rounded-full border bg-green-100 text-green-800 border-green-200">{priority}</span>;
      },
    },
    {
      key: 'progress',
      name: 'TIẾN ĐỘ',
      renderCell: ({ row: { progress } }) => {
        return (
          <div className="flex flex-col gap-1">
            <TextDescription>
              Tiến độ
              {' '}
              {progress}
              %
            </TextDescription>
            <ProgressBar value={progress} color="blue" />
          </div>
        );
      },
    },
    {
      key: 'status',
      name: 'TRẠNG THÁI',
      renderCell: ({ row: { status } }) => {
        return <span className="px-2 py-1 text-xs font-medium rounded-full border bg-green-100 text-green-800 border-green-200">{status?.label}</span>;
      },
    },
    {
      key: 'tags',
      name: 'TAGS',
      renderCell: ({ row: { tags } }) => {
        return (
          <div className="flex items-center gap-1">
            {tags?.map((tag) => {
              return (
                <span
                  key={tag?.label}
                  className="px-2 py-1 text-xs font-medium rounded-full border bg-green-100 text-green-800 border-green-200"
                >
                  {tag?.label}
                </span>
              );
            })}
          </div>
        );
      },
    },
    {
      key: 'createdAt',
      name: 'NGÀY TẠO',
      renderCell: ({ row: { createdAt } }) => {
        return (
          <div className="flex flex-col">
            <TitleWithDescription
              title={createdAt?.date}
              description={createdAt?.time}
              classNameTitle="text-sm"
              classNameHeader="[&>p]:text-xs"
            />
            <TextDescription className="text-xs">{createdAt?.by}</TextDescription>
          </div>
        );
      },
    },
    // { key: 'actions', name: 'THAO TÁC' },
  ];
};
