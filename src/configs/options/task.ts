import { TaskPriorityEnum, TaskStatusEnum, TaskTypeEnum } from '@/generated/graphql';

export const optionsTaskPriority = [
  { label: 'Thấp', value: TaskPriorityEnum.LOW, color: 'green' },
  { label: 'Trung bình', value: TaskPriorityEnum.MEDIUM, color: 'yellow' },
  { label: 'Cao', value: TaskPriorityEnum.HIGH, color: 'red' },
];

export const optionsTaskStatus = [
  { label: 'Chưa làm', value: TaskStatusEnum.TODO, color: 'yellow' },
  { label: 'Đang làm', value: TaskStatusEnum.IN_PROGRESS, color: 'blue' },
  { label: 'Hoàn tất', value: TaskStatusEnum.DONE, color: 'green' },
];

export const optionsTaskStatusNew = [
  { label: 'Tổng công việc', value: 'all', color: 'blue' },
  { label: 'Chưa làm', value: TaskStatusEnum.TODO, color: 'gray' },
  { label: 'Đang làm', value: TaskStatusEnum.IN_PROGRESS, color: 'yellow' },
  { label: 'Hoàn tất', value: TaskStatusEnum.DONE, color: 'green' },
];

export const optionsTaskType = [
  { label: 'Lead', value: TaskTypeEnum.LEAD, color: 'blue' },
  { label: 'Đơn hàng', value: TaskTypeEnum.ORDER, color: 'green' },
  { label: 'Khách hàng', value: TaskTypeEnum.CUSTOMER, color: 'purple' },
  { label: 'Công việc chung', value: TaskTypeEnum.GENERAL, color: 'teal' },
];
