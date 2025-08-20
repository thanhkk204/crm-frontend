'use client';
import type { IActionBaseIconProps } from '@/types/table-action';
import { TbEye } from 'react-icons/tb';
import ActionBase from './action-base';

const ActionEye = <T,>({
  content = 'partial.view',
  onClick,
  values,
  ...props
}: IActionBaseIconProps<T>) => {
  return (
    <ActionBase
      variant="purple"
      content={content}
      {...props}
    >
      <TbEye onClick={() => onClick?.(values)} size={20} />
    </ActionBase>
  );
};

export default ActionEye;
