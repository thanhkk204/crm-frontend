'use client';
import type { FC, HTMLProps } from 'react';
import { cn } from '@/utils/cn';

type HoverItemProps = {
  active?: boolean;
} & HTMLProps<HTMLDivElement>;

const HoverItem: FC<HoverItemProps> = ({
  children,
  disabled,
  onClick,
  className,
  active,
  ...props
}) => {
  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events
    <div
      className={cn(
        'cursor-pointer rounded-full p-2 transition-colors duration-300',
        !disabled
          ? active
            ? 'bg-semi-transparent'
            : 'hover:text-charcoal-blue hover:bg-semi-transparent'
          : undefined,
        className,
      )}
      onClick={!disabled ? onClick : undefined}
      {...props}
    >
      {children}
    </div>
  );
};

export default HoverItem;
