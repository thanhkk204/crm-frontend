import type { VariantProps } from 'class-variance-authority';
import type { FC, HTMLAttributes } from 'react';
import { cn } from '@/utils/cn';
import { cva } from 'class-variance-authority';

// eslint-disable-next-line react-refresh/only-export-components
export const circleFilledUIVariants = cva('rounded-full', {
  variants: {
    color: {
      green: 'bg-green-500',
      red: 'bg-red-500',
    },
    size: {
      xss: 'size-1',
      xs: 'size-2',
      sm: 'size-4',
      md: 'size-6',
      lg: 'size-8',
    },
  },
  defaultVariants: {
    size: 'xs',
    color: 'green',
  },
});

type CircleFilledProps = {
  disableHover?: boolean;
} & VariantProps<typeof circleFilledUIVariants> & HTMLAttributes<HTMLDivElement>;

const CircleFilled: FC<CircleFilledProps> = ({ color, className, disableHover, size, ...props }) => {
  return (
    <div
      className={
        cn(circleFilledUIVariants({ color, className, size }), {
          'group-hover:animate-pulse hover:animate-pulse': !disableHover,
        })
      }
      {...props}
    >
    </div>
  );
};

export default CircleFilled;
