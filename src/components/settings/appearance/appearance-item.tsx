import type { VariantProps } from 'class-variance-authority';
import type { FC, PropsWithChildren } from 'react';
import { cn } from '@/utils/cn';
import { cva } from 'class-variance-authority';

const appearanceItemVariants = cva(
  'w-40 h-20 rounded-md border box-border flex items-end pl-6 pt-6 overflow-hidden cursor-pointer transition-all duration-300 ease-in-out',
  {
    variants: {
      color: {
        light: 'bg-[#f1f1f1] [&>div]:bg-white',
        dark: 'bg-[#1d1d1d] border-[#222222] [&>div]:bg-[#1d1d1d] [&>div]:border-[#333333] text-[#cccccc]',
      },
    },
    defaultVariants: {
      color: 'light',
    },
  },
);

export type AppearanceItemProps = {
  className?: string;
  isGroupHover?: boolean;
} & VariantProps<typeof appearanceItemVariants> &
PropsWithChildren;

const AppearanceItem: FC<AppearanceItemProps> = ({
  color = 'light',
  className,
  children = 'Aa',
  isGroupHover,
}) => {
  return (
    <div
      className={cn(
        appearanceItemVariants({ color, className }),
        isGroupHover ? 'group-hover:pt-5' : 'hover:pt-5',
      )}
    >
      <div className="rounded-tl-md border box-border border-r-0 border-b-0 h-full w-full pl-2 pt-2 text-xl font-normal">
        {children}
      </div>
    </div>
  );
};

export default AppearanceItem;
