'use client';
import type { IActionBaseIconProps } from '@/types/table-action';
import { TbEdit } from 'react-icons/tb';
import ActionBase from './action-base';

const ActionEdit = <T,>({
  content = 'partial.update',
  onClick,
  values,
  ...props
}: IActionBaseIconProps<T>) => {
  return (
    <ActionBase
      variant="blue"
      content={content}
      {...props}
    >
      <TbEdit onClick={() => onClick?.(values)} size={20} />
    </ActionBase>
  );
};

export default ActionEdit;
