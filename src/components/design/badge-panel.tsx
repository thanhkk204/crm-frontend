import type { VariantProps } from 'class-variance-authority';
import type { FC, HTMLAttributes } from 'react';
import type { IconMappingProps } from '../ui/icon-mapping';
import { cva } from 'class-variance-authority';
import { cn } from '@/utils/cn';
import IconMapping from '../ui/icon-mapping';

const badgePanelVariants = cva(
  'flex items-center space-x-1 rounded-full px-2 py-1 text-xs font-bold',
  {
    variants: {
      variant: {
        purple: 'bg-purple-100 text-purple-700 [&>svg]:text-purple-600',
      },
    },
    defaultVariants: {},
  },
);

type BadgePanelProps = {} & VariantProps<typeof badgePanelVariants>
  & HTMLAttributes<HTMLDivElement>
  & Pick<IconMappingProps, 'icon'>;

const BadgePanel: FC<BadgePanelProps> = ({
  variant,
  className,
  icon,
  children,
  ...props
}) => {
  return (
    <div className={cn(badgePanelVariants({ variant, className }))} {...props}>
      <IconMapping icon={icon} className="w-3 h-3" />
      {children}
    </div>
  );
};

export default BadgePanel;
