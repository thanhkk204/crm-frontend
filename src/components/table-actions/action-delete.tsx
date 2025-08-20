'use client';
import type { IActionBaseIconProps } from '@/types/table-action';
import { IoMdTrash } from 'react-icons/io';
import ActionBase from './action-base';

const ActionDelete = <T,>({
  content = 'partial.delete',
  onClick,
  values,
  ...props
}: IActionBaseIconProps<T>) => {
  return (
    <ActionBase
      variant="red"
      content={content}
      {...props}
    >
      <IoMdTrash onClick={() => onClick?.(values)} size={20} />
    </ActionBase>
  );
};

export default ActionDelete;
