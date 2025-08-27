import type { VariantProps } from 'class-variance-authority';
import type { FC, HTMLAttributes } from 'react';
import type { IconMappingProps } from '../ui/icon-mapping';
import { cn } from '@/utils/cn';
import { cva } from 'class-variance-authority';
import IconMapping from '../ui/icon-mapping';

// eslint-disable-next-line react-refresh/only-export-components
export const iconWapperVariants = cva(
  '',
  {
    variants: {
      color: {
        blue: 'bg-blue-100 text-blue-600',
        purple: 'bg-purple-100 text-purple-600',
        orange: 'bg-orange-100 text-orange-600',
        green: 'bg-green-100 text-green-600',
        yellow: 'bg-yellow-100 text-yellow-600',
        gray: 'bg-gray-100 text-gray-600',
        cyan: 'bg-cyan-100 text-cyan-600',
        red: 'bg-red-100 text-red-600',
        teal: 'bg-teal-100 text-teal-600',
      },
      rounded: {
        lg: 'rounded-lg',
        sm: 'rounded-sm',
        xl: 'rounded-xl',
        full: 'rounded-full',
      },
    },
    defaultVariants: {
      color: 'blue',
    },
  },
);

export type IconWapperProps = {
  iconProps?: Omit<IconMappingProps, 'icon'>;
} & HTMLAttributes<HTMLDivElement> & Pick<IconMappingProps, 'icon'> & VariantProps<typeof iconWapperVariants>;

const IconWapper: FC<IconWapperProps> = ({ icon, children, iconProps, color, className, rounded, ...props }) => {
  return (
    <div className={cn('p-2', iconWapperVariants({ className, color, rounded }))} {...props}>
      {children || <IconMapping icon={icon} size={24} {...iconProps} />}
    </div>
  );
};

export default IconWapper;
