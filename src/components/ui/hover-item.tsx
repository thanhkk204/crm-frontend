/* eslint-disable jsx-a11y/no-static-element-interactions */
/* eslint-disable jsx-a11y/click-events-have-key-events */
'use client';
import type { VariantProps } from 'class-variance-authority';
import type { FC, HTMLProps, MouseEventHandler } from 'react';
import { cn } from '@/utils/cn';
import { cva } from 'class-variance-authority';
import { useCallback } from 'react';

const hoverColorVariants = cva(
  'cursor-pointer rounded-full p-2 transition-all duration-300',
  {
    variants: {
      hover: {
        primary:
          'hover:text-white hover:bg-primary data-[active="true"]:bg-primary',
        semi: 'hover:text-charcoal-blue hover:bg-semi-transparent data-[active="true"]:bg-semi-transparent',
        reset: '',
      },
    },
    defaultVariants: {
      hover: 'semi',
    },
  },
);

type HoverItemProps = {
  active?: boolean;
} & HTMLProps<HTMLDivElement> &
VariantProps<typeof hoverColorVariants>;

const HoverItem: FC<HoverItemProps> = ({
  children,
  disabled,
  onClick,
  className,
  active,
  hover,
  ...props
}) => {
  const handleClick: MouseEventHandler<HTMLDivElement> = useCallback(
    (e) => {
      if (disabled) {
        return;
      }
      onClick?.(e);
    },
    [disabled, onClick],
  );

  return (
    <div
      data-disabled={disabled}
      data-active={active}
      className={cn(
        hoverColorVariants({ className, hover }),
        disabled && 'pointer-events-none',
      )}
      onClick={handleClick}
      {...props}
    >
      {children}
    </div>
  );
};

export default HoverItem;
