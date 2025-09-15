/* eslint-disable style/indent-binary-ops */
import type { VariantProps } from 'class-variance-authority';
import type { FC, HTMLAttributes } from 'react';
import { cn } from '@/utils/cn';
import { cva } from 'class-variance-authority';

const badgeUrgentVariants = cva(
  'group flex items-center rounded-full font-bold transition-colors border border-transparent text-xs',
  {
    variants: {
      variant: {
        outline:
          'border-current bg-[color:color-mix(in_srgb,currentColor_20%,transparent)]',
        solid: 'bg-current text-white',
      },
      color: {
        red: 'text-destructive',
        green: 'text-green-600',
        orange: 'text-orange-600',
        purple: 'text-purple-600',
        blue: 'text-blue-600',
        gray: 'text-gray-600',
        violet: 'text-violet-600',
        teal: 'text-teal-600',
        yellow: 'text-yellow-600',
        pink: 'text-pink-600',
        indigo: 'text-indigo-600',
        cyan: 'text-cyan-600',
      },
      rounded: {
        'none': '',
        'sm': 'rounded-sm',
        'md': 'rounded-md',
        'lg': 'rounded-lg',
        'xl': 'rounded-xl',
        '2xl': 'rounded-2xl',
        'full': 'rounded-full',
      },
      opacity: {
        10: 'bg-[color:color-mix(in_srgb,currentColor_10%,transparent)]',
        20: 'bg-[color:color-mix(in_srgb,currentColor_20%,transparent)]',
        30: 'bg-[color:color-mix(in_srgb,currentColor_30%,transparent)]',
        40: 'bg-[color:color-mix(in_srgb,currentColor_40%,transparent)]',
        50: 'bg-[color:color-mix(in_srgb,currentColor_50%,transparent)]',
        60: 'bg-[color:color-mix(in_srgb,currentColor_60%,transparent)]',
      },
      borderOpacity: {
        10: 'border-[color:color-mix(in_srgb,currentColor_10%,transparent)]',
        20: 'border-[color:color-mix(in_srgb,currentColor_20%,transparent)]',
        30: 'border-[color:color-mix(in_srgb,currentColor_30%,transparent)]',
        40: 'border-[color:color-mix(in_srgb,currentColor_40%,transparent)]',
        50: 'border-[color:color-mix(in_srgb,currentColor_50%,transparent)]',
        60: 'border-[color:color-mix(in_srgb,currentColor_60%,transparent)]',
        70: 'border-[color:color-mix(in_srgb,currentColor_70%,transparent)]',
        80: 'border-[color:color-mix(in_srgb,currentColor_80%,transparent)]',
      },
    },
    defaultVariants: {
      variant: 'outline',
      color: 'red',
      rounded: 'full',
    },
    compoundVariants: [
      {
        variant: 'solid',
        className: '[&>*]:text-white',
      },
    ],
  },
);

export type BadgeUrgentProps = {
  isPulse?: boolean;
  disabled?: boolean;
  classNameContent?: string;
  disableHover?: boolean;
} & VariantProps<typeof badgeUrgentVariants>
  & HTMLAttributes<HTMLDivElement>;

const BadgeUrgent: FC<BadgeUrgentProps> = ({
  isPulse,
  variant = 'outline',
  color,
  className,
  rounded,
  disabled,
  children,
  classNameContent,
  opacity,
  disableHover,
  borderOpacity,
  ...props
}) => {
  const isSolid = variant === 'solid';
  const isOutline = variant === 'outline';
  return (
    <div
      data-hover={false}
      className={cn(
        {
          'animate-pulse': isPulse,
          'pointer-events-none opacity-50': disabled,
          'bg-[color:color-mix(in_srgb,currentColor_80%,transparent)]':
            !disableHover && isSolid,
          'hover:bg-current': !disableHover && isOutline,
        },
        badgeUrgentVariants({ variant, color, rounded, className, opacity, borderOpacity }),
      )}
      {...props}
    >
      <div
        className={cn(
          'flex items-center justify-center gap-1 px-2.5 py-0.5',
          classNameContent,
          {
            '!text-current': !!opacity && variant === 'solid',
            'group-hover:text-white': !disableHover && isOutline,
          },
        )}
      >
        {children}
      </div>
    </div>
  );
};

export default BadgeUrgent;
