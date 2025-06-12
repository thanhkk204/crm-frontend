import type { FC } from 'react';
import { cn } from '@/utils/cn';

type TextDisplayProps = {
  text: string;
  displayedMaxRows?: number;
  className?: string;
};

const TextDisplay: FC<TextDisplayProps> = ({ text, displayedMaxRows, className }) => {
  return (
    <div className={cn('flex items-center text-333333', displayedMaxRows && 'h-[20px]', className)}>
      {text}
    </div>
  );
};

export default TextDisplay;
