import type { FC, HTMLProps, PropsWithChildren } from 'react';
import { cn } from '@/utils/cn';

type ActionWapperProps = {} & PropsWithChildren & HTMLProps<HTMLDivElement>;

const ActionWapper: FC<ActionWapperProps> = ({
  children,
  className,
  ...props
}) => {
  return (
    <div
      className={cn(
        className,
        'flex items-center justify-center flex-wrap gap-2',
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export default ActionWapper;
