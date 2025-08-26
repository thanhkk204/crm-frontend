import { TaskPriorityEnum, TaskStatusEnum, TaskTypeEnum } from '@/generated/graphql';

export const optionsTaskPriority = [
  { label: 'Thấp', value: TaskPriorityEnum.LOW, color: 'green', bgColor: 'bg-red-50', text: 'text-red-500' },
  { label: 'Trung bình', value: TaskPriorityEnum.MEDIUM, color: 'yellow', bgColor: 'bg-yellow-50', text: 'text-yellow-500' },
  { label: 'Cao', value: TaskPriorityEnum.HIGH, color: 'red', bgColor: 'bg-gray-50', text: 'text-gray-500' },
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
  { label: 'Lead', value: TaskTypeEnum.LEAD, color: 'blue', bgColor: 'bg-blue-50', text: 'text-blue-500' },
  { label: 'Đơn hàng', value: TaskTypeEnum.ORDER, color: 'green', bgColor: 'bg-green-50', text: 'text-green-500' },
  { label: 'Khách hàng', value: TaskTypeEnum.CUSTOMER, color: 'purple', bgColor: 'bg-purple-50', text: 'text-purple-500' },
  { label: 'Công việc chung', value: TaskTypeEnum.GENERAL, color: 'teal', bgColor: 'bg-teal-50', text: 'text-teal-500' },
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
