import type { IconProps } from '@tabler/icons-react';
import type { VariantProps } from 'class-variance-authority';
import type { FC } from 'react';
import { cn } from '@/utils/cn';
import { IconCircleFilled } from '@tabler/icons-react';
import { cva } from 'class-variance-authority';

// eslint-disable-next-line react-refresh/only-export-components
export const circleFilledUIVariants = cva('group-active:fill-current', {
  variants: {
    color: {
      green: 'fill-green-500 text-green-500',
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
} & VariantProps<typeof circleFilledUIVariants> & IconProps;

const CircleFilled: FC<CircleFilledProps> = ({ color, className, disableHover, ...props }) => {
  return (
    <IconCircleFilled
      className={cn(
        circleFilledUIVariants({ color, className }),
        {
          'group-hover:animate-pulse': !disableHover,
        },
      )}
      {...props}
    />
  );
};

export default CircleFilled;
