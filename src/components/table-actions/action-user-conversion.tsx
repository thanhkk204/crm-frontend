'use client';
import type { IActionBaseIconProps } from '@/types/table-action';
import { IconUser } from '@tabler/icons-react';
import ActionBase from './action-base';

const ActionUserConversion = <T,>({
  content = 'Chuyển thành khách hàng',
  onClick,
  values,
  ...props
}: IActionBaseIconProps<T>) => {
  return (
    <ActionBase
      variant="green"
      content={content}
      {...props}
    >
      <IconUser onClick={() => onClick?.(values)} size={20} />
    </ActionBase>
  );
};

export default ActionUserConversion;
