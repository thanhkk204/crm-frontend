import type { FC, ReactNode } from 'react';
import { cn } from '@/utils/cn';
import { ArrowUp } from 'lucide-react';
import Tooltip from '../ui/tooltip';

type IncrementDecrementBoxProps = {
  isUp?: boolean;
  content?: ReactNode;
};

const IncrementDecrementBox: FC<IncrementDecrementBoxProps> = ({ isUp, content }) => {
  return (
    <Tooltip content={content} disabled={!content}>
      <div className={cn('size-5 text-base text-white flex items-center justify-center rounded-full', !isUp ? '[&>*]:-rotate-180 bg-red-500' : 'bg-green-500', !!content && 'cursor-pointer')}>
        <ArrowUp size={18} />
      </div>
    </Tooltip>

  );
};

export default IncrementDecrementBox;
