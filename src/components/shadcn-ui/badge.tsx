'use client';
import type { VariantProps } from 'class-variance-authority';
import { cn } from '@/utils/cn';
import { cva } from 'class-variance-authority';

import * as React from 'react';

const badgeVariants = cva(
  'inline-flex items-center',
  {
    variants: {
      variant: {
        default:
          'border-transparent bg-primary text-primary-foreground shadow hover:bg-primary/80',
        secondary:
          'border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80',
        destructive:
          'border-transparent bg-destructive text-destructive-foreground shadow hover:bg-destructive/80',
        outline: 'text-foreground',
        success:
          'bg-green-600 text-destructive-foreground shadow bg-green-600/80',
        navyBlue: 'bg-sky-blue text-deep-navy-blue shadow bg-sky-blue/80',
        lightSkin: 'bg-light-skin-tone text-terracotta-brown shadow bg-light-skin-tone/80',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

export type BadgeProps = {
  isReset?: boolean;
} & React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof badgeVariants>;

function Badge({ className, variant, isReset, ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        badgeVariants({ variant }),
        className,
        !isReset && 'rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 hover:bg-transparent',
      )}
      {...props}
    />
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export { Badge, badgeVariants };
