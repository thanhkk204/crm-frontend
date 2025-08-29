import type { Task } from '@/generated/graphql';
import { TaskTypeEnum } from '@/generated/graphql';
import { joinFullName } from '../functions';

export const getValueTask = (task: Task) => {
  const type = task?.type;
  let title = '-';
  let description = '';
  if (type === TaskTypeEnum.LEAD) {
    title = task?.lead?.name ?? '-';
    description = task?.lead?.phone ?? '';
  } else if (type === TaskTypeEnum.ORDER) {
    title = task?.order?.orderNumber ?? '';
  } else if (type === TaskTypeEnum.CUSTOMER) {
    title = joinFullName(task?.customer as any) || '-';
    description = task?.customer?.phones?.primaryPhoneNumber ?? '-';
  }
  return {
    title,
    description,
  };
};
