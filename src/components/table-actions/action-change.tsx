'use client';
import type { IActionBaseIconProps } from '@/types/table-action';
import { TbStatusChange } from 'react-icons/tb';
import ActionBase from './action-base';

const ActionChange = <T,>({
  content = 'partial.change_position',
  onClick,
  values,
  ...props
}: IActionBaseIconProps<T>) => {
  return (
    <ActionBase variant="orange" content={content} {...props}>
      <TbStatusChange onClick={() => onClick?.(values)} size={20} />
    </ActionBase>
  );
};

export default ActionChange;
