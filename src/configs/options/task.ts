import { TaskPriorityEnum, TaskStatusEnum, TaskTypeEnum } from '@/generated/graphql';

export const optionsTaskPriority = [
  { label: 'Ưu tiên thấp', value: TaskPriorityEnum.LOW },
  { label: 'Ưu tiên trung bình', value: TaskPriorityEnum.MEDIUM },
  { label: 'Ưu tiên cao', value: TaskPriorityEnum.HIGH },
];

export const optionsTaskStatus = [
  { label: 'Chưa bắt đầu', value: TaskStatusEnum.TODO },
  { label: 'Đang thực hiện', value: TaskStatusEnum.IN_PROGRESS },
  { label: 'Đã hoàn thành', value: TaskStatusEnum.DONE },
];

export const optionsTaskType = [
  { label: 'Lead', value: TaskTypeEnum.LEAD },
  { label: 'Đơn hàng', value: TaskTypeEnum.ORDER },
  { label: 'Khách hàng', value: TaskTypeEnum.CUSTOMER },
  { label: 'Công việc chung', value: TaskTypeEnum.GENERAL },
];
