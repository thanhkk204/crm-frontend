'use client';
import type { IActionBaseIconProps } from '@/types/table-action';
import { IconDownload } from '@tabler/icons-react';
import ActionBase from './action-base';

const ActionDownload = <T,>({
  content = 'Tải xuống',
  onClick,
  values,
  ...props
}: IActionBaseIconProps<T>) => {
  return (
    <ActionBase
      variant="indigo"
      content={content}
      {...props}
    >
      <IconDownload onClick={() => onClick?.(values)} size={20} />
    </ActionBase>
  );
};

export default ActionDownload;
