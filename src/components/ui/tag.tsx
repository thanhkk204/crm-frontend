import type { TAG_LIGHT } from '@/constants/tag-light';
import type { FC, HTMLAttributes, PropsWithChildren } from 'react';
import { cn } from '@/utils/cn';
import { getBackgroundAndColor } from '@/utils/fields/get-background-color';

export type TagProps = {
  preventShrink?:
  boolean;
  preventPadding?: boolean;
  color?: keyof typeof TAG_LIGHT;
  className?: HTMLAttributes<HTMLElement>;
} & PropsWithChildren;

const Tag: FC<TagProps> = ({ children, color, preventShrink, className, preventPadding, ...props }) => {
  const { backgroundColor, textColor: textActive } = getBackgroundAndColor(color);

  return (
    <div
      className={cn('inline-flex items-center gap-1 rounded text-sm', preventShrink && 'whitespace-nowrap w-fit', preventPadding ? 'p-0' : 'px-2', className)}
      style={{
        backgroundColor,
        color: textActive,
      }}
      {...props}
    >
      {children}
    </div>
  );
};

export default Tag;
