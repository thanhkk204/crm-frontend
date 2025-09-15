import type { VariantProps } from 'class-variance-authority';
import type { ButtonHTMLAttributes, FC, ReactNode } from 'react';
import type { IconWapperProps } from '../design/icon-wapper';
import { cn } from '@/utils/cn';
import { cva } from 'class-variance-authority';
import IconWapper from '../design/icon-wapper';

// eslint-disable-next-line react-refresh/only-export-components
export const compareButtonUIVariants = cva(
  'group flex items-center bg-white gap-3 rounded-xl px-2.5 py-1 shadow-sm active:shadow-md active:scale-[0.98] transition-all duration-200 hover:scale-[1.03] border border-gray-200 hover:shadow-lg',
  {
    variants: {
      color: {
        green:
          'text-emerald-500 hover:text-emerald-600 hover:border-emerald-300 hover:bg-emerald-50/50 data-[active=true]:border-emerald-400 data-[active=true]:bg-emerald-100/70',
        purple:
          'text-purple-500 hover:text-purple-600 hover:border-purple-300 hover:bg-purple-50/50 data-[active=true]:border-purple-400 data-[active=true]:bg-purple-100/70',
      },
    },
    defaultVariants: {
      color: 'green',
    },
  },
);

type CompareButtonProps = {
  title?: ReactNode;
  desc?: ReactNode;
  classNameIcon?: string;
  classNameHeading?: string;
  classNameTitle?: string;
  active?: boolean;
} & VariantProps<typeof compareButtonUIVariants>
& ButtonHTMLAttributes<HTMLButtonElement>
& Pick<IconWapperProps, 'icon'>;

const CompareButton: FC<CompareButtonProps> = ({
  color,
  title,
  desc,
  className,
  classNameIcon,
  classNameHeading,
  classNameTitle,
  type = 'button',
  active,
  icon,
  ...props
}) => {
  return (
    <button
      type={type}
      className={cn(compareButtonUIVariants({ color, className }))}
      data-active={active}
      {...props}
    >
      <IconWapper
        className={cn(
          'flex items-center justify-center bg-current text-current rounded-lg w-6 h-6 transition-all duration-200 shadow-sm',
          'group-hover:scale-110 group-hover:shadow-md group-active:scale-105',
          classNameIcon,
        )}
        color={color}
        icon={icon}
        iconProps={{ size: 16, className: 'text-white flex-shrink-0' }}
      />
      <div className={cn('flex flex-col items-start', classNameHeading)}>
        {title && (
          <span
            className={cn(
              'text-sm font-semibold text-current transition-colors duration-200',
              classNameTitle,
            )}
          >
            {title}
          </span>
        )}
        {desc}
      </div>
    </button>
  );
};

export default CompareButton;
