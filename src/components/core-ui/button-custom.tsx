import type { VariantProps } from 'class-variance-authority';
import type { ButtonHTMLAttributes, FC } from 'react';
import type { IconMappingProps } from '../ui/icon-mapping';
import { cn } from '@/utils/cn';
import { cva } from 'class-variance-authority';
import IconMapping from '../ui/icon-mapping';

const buttonCustomVariants = cva(
  [
    'text-sm font-medium',
    'transition-colors disabled:pointer-events-none disabled:opacity-50',
    'h-9 rounded-md px-3',
    'border border-transparent group',
  ].join(' '),
  {
    variants: {
      variant: {
        outline:
          'border-current hover:bg-[color:color-mix(in_srgb,currentColor_20%,transparent)]',
        solid: 'bg-current text-white',
        outlineOpacity: 'border-current',
      },
      color: {
        red: 'text-destructive',
        green: 'text-green-600',
        orange: 'text-orange-600',
        purple: 'text-purple-600',
        gray: 'text-gray-600',
        blue: 'text-blue-600',
      },

      opacity: {
        10: 'bg-[color:color-mix(in_srgb,currentColor_10%,transparent)]',
        20: 'bg-[color:color-mix(in_srgb,currentColor_20%,transparent)]',
        30: 'bg-[color:color-mix(in_srgb,currentColor_30%,transparent)]',
        40: 'bg-[color:color-mix(in_srgb,currentColor_40%,transparent)]',
        50: 'bg-[color:color-mix(in_srgb,currentColor_50%,transparent)]',
        60: 'bg-[color:color-mix(in_srgb,currentColor_60%,transparent)]',
      },
    },
    defaultVariants: {
      color: 'red',
      variant: 'solid',
    },
    compoundVariants: [
      {
        variant: 'solid',
        className:
          '[&>*]:text-white hover:bg-[color:color-mix(in_srgb,currentColor_80%,transparent)]',
      },
      { variant: 'outline', className: 'hover:bg-current' },
      {
        variant: 'outlineOpacity',
        className:
          'hover:bg-[color:color-mix(in_srgb,currentColor_30%,transparent)]',
      },
    ],
  },
);

type ButtonCustomProps = {
  startIcon?: IconMappingProps['icon'];
  endIcon?: IconMappingProps['icon'];
  showSpin?: boolean;
} & ButtonHTMLAttributes<HTMLButtonElement>
& VariantProps<typeof buttonCustomVariants>;

const ButtonCustom: FC<ButtonCustomProps> = ({
  variant,
  color,
  className,
  children,
  startIcon,
  showSpin,
  endIcon,
  opacity,
  ...props
}) => {
  const isVariantOutline = variant === 'outline';
  return (
    <button
      type="button"
      className={cn(
        buttonCustomVariants({ variant, color, className, opacity }),
      )}
      {...props}
    >
      <div
        className={cn('flex items-center justify-center gap-1', {
          'group-hover:text-white': isVariantOutline,
        })}
      >
        {startIcon && (
          <IconMapping className="size-4 flex-shrink-0" icon={startIcon} />
        )}
        {children}
        {endIcon && (
          <IconMapping className="size-4 flex-shrink-0" icon={endIcon} />
        )}
      </div>
    </button>
  );
};

export default ButtonCustom;
