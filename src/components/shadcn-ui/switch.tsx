'use client';

import type { VariantProps } from 'class-variance-authority';

import { cn } from '@/utils/cn';
import * as SwitchPrimitives from '@radix-ui/react-switch';
import { cva } from 'class-variance-authority';
import * as React from 'react';

const switchVariants = cva(
  'peer inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent shadow-sm transition-colors disabled:cursor-not-allowed disabled:opacity-50 data-[state=unchecked]:bg-input',
  {
    variants: {
      variant: {
        primary: 'data-[state=checked]:bg-primary',
        green: 'data-[state=checked]:bg-green-600',
        red: 'data-[state=checked]:bg-red-600',
      },
    },
    defaultVariants: {
      variant: 'primary',
    },
  },
);

export type SwitchProps = {} & React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root> & VariantProps<typeof switchVariants>;

const Switch = ({ ref, className, variant, ...props }: SwitchProps & { ref?: React.RefObject<React.ComponentRef<typeof SwitchPrimitives.Root> | null> }) => (
  <SwitchPrimitives.Root
    className={cn(switchVariants({ className, variant }))}
    {...props}
    ref={ref}
  >
    <SwitchPrimitives.Thumb
      className={cn(
        'pointer-events-none block h-4 w-4 rounded-full bg-background shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-4 data-[state=unchecked]:translate-x-0',
      )}
    />
  </SwitchPrimitives.Root>
);
Switch.displayName = SwitchPrimitives.Root.displayName;

export { Switch };
