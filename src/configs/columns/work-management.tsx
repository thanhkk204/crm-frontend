import type { TColumnsTable } from '@/components/react-table-grid-custom/types';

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

export const columnTableWorkManagement
  = (): TColumnsTable<WorkManagementRow> => {
    return [
      {
        key: 'name',
        name: 'CÔNG VIỆC',
      },
      {
        key: 'category',
        name: 'PHÂN LOẠI',
      },
      {
        key: 'related',
        name: 'LIÊN QUAN',
      },
      {
        key: 'assignee',
        name: 'NGƯỜI PHỤ TRÁCH',
      },
      {
        key: 'deadline',
        name: 'THỜI HẠN',
      },
      {
        key: 'priority',
        name: 'ƯU TIÊN',
      },
      {
        key: 'progress',
        name: 'TIẾN ĐỘ',
      },
      {
        key: 'status',
        name: 'TRẠNG THÁI',
      },
      {
        key: 'tags',
        name: 'TAGS',
      },
      {
        key: 'createdAt',
        name: 'NGÀY TẠO',
      },
    ];
  };
