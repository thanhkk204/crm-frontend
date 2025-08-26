'use client';
import type { IActionBaseIconProps } from '@/types/table-action';
import { IconUser } from '@tabler/icons-react';
import ActionBase from './action-base';

const ActionUserConversion = <T,>({
  content = 'Chuyển thành khách hàng',
  onClick,
  values,
  disabled,
  ...props
}: IActionBaseIconProps<T>) => {
  return (
    <ActionBase
      variant="green"
      content={content}
      disabled={disabled}
      {...props}
    >
      <IconUser onClick={() => !disabled && onClick?.(values)} size={20} />
    </ActionBase>
  );
};

export default ActionUserConversion;
