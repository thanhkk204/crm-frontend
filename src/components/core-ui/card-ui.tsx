import type { VariantProps } from 'class-variance-authority';
import type { ElementType, HTMLAttributes, PropsWithChildren } from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '@/utils/cn';

// eslint-disable-next-line react-refresh/only-export-components
export const cardUIVariants = cva('p-4', {
  variants: {
    bg: {
      blue: 'bg-blue-50',
      red: 'bg-red-50',
      purple: 'bg-purple-50',
      orange: 'bg-orange-50',
      green: 'bg-green-50',
      gray: 'bg-gray-50',
      yellow: 'bg-yellow-50',
      indigo: 'bg-indigo-50',
      teal: 'bg-teal-50',
      cyan: 'bg-cyan-50',
    },
    gradientTo: {
      white: 'to-white',
      blue: 'to-blue-50',
      red: 'to-red-50',
      green: 'to-green-50',
      purple: 'to-purple-50',
      orange: 'to-orange-50',
      gray: 'to-gray-50',
      yellow: 'to-yellow-50',
      indigo: 'to-indigo-50',
      teal: 'to-teal-50',
      cyan: 'to-cyan-50',
    },
    gradientForm: {
      blue: 'from-blue-50',
      red: 'from-red-50',
      purple: 'from-purple-50',
      orange: 'from-orange-50',
      green: 'from-green-50',
      gray: 'from-gray-50',
      yellow: 'from-yellow-50',
      indigo: 'from-indigo-50',
      teal: 'from-teal-50',
      cyan: 'from-cyan-50',
    },
    rounded: {
      sm: 'rounded-sm',
      md: 'rounded-md',
      lg: 'rounded-lg',
      xl: 'rounded-xl',
    },
    border: {
      blue: 'border-blue-100',
      red: 'border-red-100',
      purple: 'border-purple-100',
      orange: 'border-orange-100',
      green: 'border-green-100',
      gray: 'border-gray-100',
      yellow: 'border-yellow-100',
      indigo: 'border-indigo-100',
      teal: 'border-teal-100',
      cyan: 'border-cyan-100',
    },
    shadow: {
      none: '',
      sm: 'shadow-sm',
      md: 'shadow-md',
      lg: 'shadow-lg',
      xl: 'shadow-xl',
    },
    interactive: {
      true: 'transition-all duration-200 hover:shadow-lg',
      false: '',
    },
    disabled: {
      true: 'opacity-50 pointer-events-none',
      false: '',
    },
  },
  defaultVariants: {
    rounded: 'md',
    shadow: 'none',
    interactive: false,
    disabled: false,
  },
});

export type CardUIProps<T extends ElementType = 'div'> = {
  as?: T;
  hiddenBorder?: boolean;
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  interactive?: boolean;
  disabled?: boolean;
} & VariantProps<typeof cardUIVariants>
& PropsWithChildren
& HTMLAttributes<HTMLDivElement>;

const CardUI = <T extends ElementType = 'div'>({
  as,
  hiddenBorder,
  border,
  gradientForm,
  gradientTo,
  rounded,
  shadow,
  interactive,
  disabled,
  children,
  className,
  bg,
  ...props
}: CardUIProps<T>) => {
  const Component = as || 'div';
  return (
    <Component
      {...props}
      className={cn(
        {
          'bg-gradient-to-br': gradientForm || gradientTo,
          'border': !hiddenBorder,
          'to-white': gradientForm && !gradientTo,
        },
        cardUIVariants({
          border,
          gradientForm,
          gradientTo,
          rounded,
          shadow,
          interactive,
          disabled,
          className,
          bg,
        }),
      )}
    >
      {children}
    </Component>
  );
};

export default CardUI;
