import type { CSSProperties, FC } from 'react';
import { cn } from '@/utils/cn';

type TextDisplayProps = {
  text: string;
  displayedMaxRows?: number;
  className?: string;
};

const TextDisplay: FC<TextDisplayProps> = ({
  text,
  displayedMaxRows,
  className,
}) => {
  return (
    <div
      className={cn(
        'flex items-center text-333333 text-sm line-clamp-2',
        !displayedMaxRows && 'h-[20px]',
        className,
      )}
      style={
        {
          WebkitLineClamp: `${displayedMaxRows ?? 1}`,
        } as CSSProperties
      }
    >
      {text}
    </div>
  );
};

export default TextDisplay;
