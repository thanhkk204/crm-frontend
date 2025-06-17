import type { VariantProps } from 'class-variance-authority';
import type { FC, HTMLAttributes, PropsWithChildren } from 'react';
import { cn } from '@/utils/cn';
import { cva } from 'class-variance-authority';

const tagVariants = cva(
  'inline-flex items-center gap-1 rounded text-sm',
  {
    variants: {
      color: {
        blue: 'bg-[#d1dffb] text-[#18356d]',
        green: 'bg-[#ddfcd8] text-[#2a5822]',
        red: 'bg-[#fed8d8] text-[#712727]',
        yellow: 'bg-[#fff6d7] text-[#746224]',
        purple: 'bg-[#e9dfff] text-[#483473]',
        orange: 'bg-[#ffe3d3] text-[#743b1b]',
      },
    },
    defaultVariants: {
      color: 'blue',
    },
  },
);

export type TagProps = { preventShrink?: boolean; preventPadding?: boolean } & PropsWithChildren & VariantProps<typeof tagVariants> & HTMLAttributes<HTMLDivElement>;

const Tag: FC<TagProps> = ({ children, color, preventShrink, className, preventPadding, ...props }) => {
  return (
    <div
      className={cn(tagVariants({ color, className }), preventShrink && 'whitespace-nowrap w-fit', preventPadding ? 'p-0' : 'px-2')}
      {...props}
    >
      {children}
    </div>
  );
};

export default Tag;
