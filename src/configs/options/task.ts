import type { IOptionTasks } from '@/types/localization/task';
import {
  TaskPriorityEnum,
  TaskStatusEnum,
  TaskTypeEnum,
} from '@/generated/graphql';

export const optionsTaskPriority = [
  {
    label: 'Thấp',
    value: TaskPriorityEnum.LOW,
    color: 'green',
    bgColor: 'bg-red-50',
    text: 'text-red-500',
  },
  {
    label: 'Trung bình',
    value: TaskPriorityEnum.MEDIUM,
    color: 'yellow',
    bgColor: 'bg-yellow-50',
    text: 'text-yellow-500',
  },
  {
    label: 'Cao',
    value: TaskPriorityEnum.HIGH,
    color: 'red',
    bgColor: 'bg-gray-50',
    text: 'text-gray-500',
  },
  {
    label: 'Gấp',
    value: TaskPriorityEnum.URGENT,
    color: 'orange',
    bgColor: 'bg-orange-50',
    text: 'text-orange-500',
  },
];

export const optionsTaskStatus = [
  { label: 'Chưa làm', value: TaskStatusEnum.TODO, color: 'yellow' },
  { label: 'Đang làm', value: TaskStatusEnum.IN_PROGRESS, color: 'blue' },
  { label: 'Hoàn tất', value: TaskStatusEnum.DONE, color: 'green' },
];

export const optionsTaskStatusNew = [
  { label: 'Tổng công việc', value: 'ALL', color: 'blue' },
  { label: 'Chưa làm', value: TaskStatusEnum.TODO, color: 'gray' },
  { label: 'Đang làm', value: TaskStatusEnum.IN_PROGRESS, color: 'yellow' },
  { label: 'Hoàn tất', value: TaskStatusEnum.DONE, color: 'green' },
  { label: 'Quá hạn', value: 'OVERDUE', color: 'red' },
  { label: 'Cần ưu tiên', value: 'URGENT', color: 'orange' },
];

export const optionsTaskType = [
  {
    label: 'Lead',
    value: TaskTypeEnum.LEAD,
    color: 'blue',
    bgColor: 'bg-blue-50',
    text: 'text-blue-500',
  },
  {
    label: 'Đơn hàng',
    value: TaskTypeEnum.ORDER,
    color: 'green',
    bgColor: 'bg-green-50',
    text: 'text-green-500',
  },
  {
    label: 'Khách hàng',
    value: TaskTypeEnum.CUSTOMER,
    color: 'purple',
    bgColor: 'bg-purple-50',
    text: 'text-purple-500',
  },
  {
    label: 'Công việc chung',
    value: TaskTypeEnum.GENERAL,
    color: 'teal',
    bgColor: 'bg-teal-50',
    text: 'text-teal-500',
  },
];

export const optionsTaskStatusProgress = [
  {
    label: 'Chậm tiến độ',
    value: 'OVERDUE',
    bgColor: 'bg-red-50',
    color: 'text-red-500',
  },
  {
    label: 'Đang tiến hành',
    value: TaskStatusEnum.IN_PROGRESS,
    bgColor: 'bg-orange-50',
    color: 'text-orange-500',
  },
  {
    label: 'Sắp hoàn thành',
    value: TaskStatusEnum.DONE,
    bgColor: 'bg-green-50',
    color: 'text-green-500',
  },
];

export const optionTasks: IOptionTasks[] = [
  {
    label: 'Công việc cần ưu tiên',
    desc: 'Phân tích độ ưu tiên và thời hạn',
    key: 'priorityTaskAnalysis',
    icon: 'IconTarget',
    gradientTo: 'orange',
    gradientForm: 'red',
    border: 'red',
    color: 'red',
    options: [
      {
        label: 'Quá hạn',
        desc: '_ leads, _ khách hàng',
        key: 'overdue.total',
        arrDynamic: ['overdue.lead', 'overdue.customer'],
        border: 'border-red-100',
        color: 'text-red-600',
      },

      {
        label: 'Hết hạn hôm nay',
        desc: 'Cần hoàn thành trong ngày hôm nay',
        key: 'dueToday',
        border: 'border-orange-100',
        color: 'text-orange-600',
      },

      {
        label: 'Hết hạn ngày mai',
        desc: 'Cần chuẩn bị và lên kế hoạch',
        key: 'dueTomorrow',
        border: 'border-yellow-100',
        color: 'text-yellow-600',
      },
    ],
  },

  {
    label: 'Công việc Khách hàng',
    desc: 'Theo dõi và chăm sóc khách hàng',
    key: 'customerTaskSummary',
    icon: 'IconUser',
    gradientTo: 'indigo',
    gradientForm: 'blue',
    border: 'blue',
    color: 'blue',
    options: [
      {
        label: 'Tổng CV khách hàng',
        desc: '_ hoàn thành, _ đang xử lý',
        key: 'total',
        arrDynamic: ['done', 'inProgress'],
        border: 'border-blue-100',
        color: 'text-blue-600',
      },

      {
        label: 'KH ưu tiên cao',
        desc: 'Khách hàng VIP và quan trọng',
        key: 'vipCustomer',
        border: 'border-purple-100',
        color: 'text-purple-600',
      },

      {
        label: 'Follow-up cần làm',
        desc: 'Chăm sóc và theo dõi khách hàng',
        key: 'followUp',
        border: 'border-green-100',
        color: 'text-green-600',
      },
    ],
  },

  {
    label: 'Công việc Leads',
    desc: 'Chuyển đổi khách hàng tiềm năng',
    key: 'leadTaskSummary',
    icon: 'IconUsers',
    gradientTo: 'cyan',
    gradientForm: 'teal',
    border: 'teal',
    color: 'teal',
    options: [
      {
        label: 'Tổng CV leads',
        desc: '_ hoàn thành, _ đang xử lý',
        key: 'total',
        arrDynamic: ['done', 'inProgress'],
        border: 'border-teal-100',
        color: 'text-teal-600',
      },

      {
        label: 'Leads nóng',
        desc: 'Cần xử lý ngay để chuyển đổi',
        key: 'hot',
        border: 'border-orange-100',
        color: 'text-orange-600',
      },

      {
        label: 'Tư vấn & Demo',
        desc: 'Hẹn demo và tư vấn sản phẩm',
        key: 'demo',
        border: 'border-blue-100',
        color: 'text-blue-600',
      },
    ],
  },
];
