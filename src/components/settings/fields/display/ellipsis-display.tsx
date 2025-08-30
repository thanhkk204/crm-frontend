import { cn } from '@/utils/cn';

type EllipsisDisplayProps = {
  children: React.ReactNode;
  maxWidth?: number;
  className?: string;
};

export const EllipsisDisplay = ({
  children,
  className,
}: EllipsisDisplayProps) => (
  <div
    className={cn(
      'flex h-[20px] truncate w-full items-center text-sm',
      className,
    )}
  >
    {children}
  </div>
);
