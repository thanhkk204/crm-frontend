'use client';
import type { IActionBaseIconProps } from '@/types/table-action';
import { IconUpload } from '@tabler/icons-react';
import ActionBase from './action-base';

const ActionUpload = <T,>({
  content = 'partial.upload',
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
      <IconUpload onClick={() => onClick?.(values)} size={20} />
    </ActionBase>
  );
};

export default ActionUpload;
