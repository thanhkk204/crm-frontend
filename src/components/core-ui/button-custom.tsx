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
    'border border-transparent',
  ]
    .join(' '),
  {
    variants: {
      variant: {
        outline: 'border-current hover:bg-[color:color-mix(in_srgb,currentColor_20%,transparent)]',
        solid: 'bg-current text-white',
      },
      color: {
        red: 'text-red-600',
        blue: 'text-blue-600',
        purple: 'text-purple-600',
      },
    },
    defaultVariants: {
      color: 'red',
      variant: 'solid',
    },
    compoundVariants: [
      { variant: 'solid', className: '[&>*]:text-white hover:bg-[color:color-mix(in_srgb,currentColor_80%,transparent)]' },
      { variant: 'outline', className: 'hover:[&>*]:text-white hover:bg-current' },
    ],
  },
);

type ButtonCustomProps = {
  startIcon?: IconMappingProps['icon'];
  endIcon?: IconMappingProps['icon'];
  showSpin?: boolean;
} & ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof buttonCustomVariants>;

const ButtonCustom: FC<ButtonCustomProps> = ({ variant, color, className, children, startIcon, showSpin, endIcon, ...props }) => {
  return (
    <button
      type="button"
      className={cn(buttonCustomVariants({ variant, color, className }))}
      {...props}
    >
      <div className="flex items-center justify-center gap-1">
        {startIcon && <IconMapping className="size-4 flex-shrink-0" icon={startIcon} />}
        {children}
        {endIcon && <IconMapping className="size-4 flex-shrink-0" icon={endIcon} />}
      </div>
    </button>
  );
};

export default ButtonCustom;
