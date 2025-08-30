import type { FC, ReactNode } from 'react';
import { cn } from '@/utils/cn';
import { ArrowUp } from 'lucide-react';
import Tooltip from '../ui/tooltip';

export type IncrementDecrementBoxProps = {
  content?: ReactNode;
  type?: 'increase' | 'reduce';
};

const IncrementDecrementBox: FC<IncrementDecrementBoxProps> = ({
  content,
  type,
}) => {
  return (
    <>
      {type !== undefined && (
        <Tooltip content={content} disabled={!content}>
          <div
            className={cn(
              'size-5 text-base text-white flex items-center justify-center rounded-full',
              type === 'reduce'
                ? '[&>*]:-rotate-180 bg-red-500'
                : 'bg-green-500',
              !!content && 'cursor-pointer',
            )}
          >
            <ArrowUp size={18} />
          </div>
        </Tooltip>
      )}
    </>
  );
};

export default IncrementDecrementBox;
