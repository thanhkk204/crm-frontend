import type { VariantProps } from 'class-variance-authority';
import type { FC } from 'react';
import type { BadgeProps } from '../shadcn-ui/badge';
import { cn } from '@/utils/cn';
import { cva } from 'class-variance-authority';
import { Badge } from '../shadcn-ui/badge';

const badgeStatusVariants = cva('flex items-center gap-1 !rounded-full', {
  variants: {
    color: {
      green:
        'bg-serene-pastel-green text-deep-emerald-green hover:bg-serene-pastel-green',
      brown:
        'bg-light-skin-tone text-terracotta-brown hover:bg-light-skin-tone',
      red: 'bg-soft-powder-pink text-deep-burgundy-red hover:bg-soft-powder-pink',
      gray: 'bg-morning-mist-gray text-muted-metallic-gray hover:bg-morning-mist-gray',
      yellow: 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100',
    },
  },
  defaultVariants: {
    color: 'green',
  },
});
type BadgeStatusProps = {
  hiddenCircle?: boolean;
} & VariantProps<typeof badgeStatusVariants>
& Omit<BadgeProps, 'variant'>;

const BadgeStatus: FC<BadgeStatusProps> = ({
  color,
  className,
  children,
  hiddenCircle,
  ...props
}) => {
  return (
    <Badge
      className={cn(
        badgeStatusVariants({ color, className }),
        !hiddenCircle
        && 'before:bg-current before:block before:size-1 before:rounded-full',
      )}
      {...props}
    >
      {children}
    </Badge>
  );
};

export default BadgeStatus;
