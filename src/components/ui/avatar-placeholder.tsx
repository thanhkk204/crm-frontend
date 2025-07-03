import type { VariantProps } from 'class-variance-authority';
import type { FC, HTMLAttributes } from 'react';
import { cn } from '@/utils/cn';
import { stringToHslColor } from '@/utils/string-to-hsl-color';
import { cva } from 'class-variance-authority';
import { useMemo } from 'react';

const avatarPlaceholderVariants = cva(
  'text-center rounded-full font-medium flex-shrink-0',
  {
    variants: {
      size: {
        xs: 'w-4 h-4 text-xs',
        sm: 'w-6 h-6 text-sm',
        base: 'w-8 h-8 text-base',
        md: 'w-10 h-10 text-md',
      },
    },
    defaultVariants: {
      size: 'xs',
    },
  },
);

type AvatarPlaceholderProps = {
  name?: string;
  color?: string;
  placeholderColorSeed?: string;
} & VariantProps<typeof avatarPlaceholderVariants> & HTMLAttributes<HTMLDivElement>;

const AvatarPlaceholder: FC<AvatarPlaceholderProps> = ({ name, className, size, placeholderColorSeed, color, style, ...props }) => {
  const fixedColor = color || stringToHslColor(placeholderColorSeed ?? '', 75, 25);
  const fixedBackgroundColor = color || stringToHslColor(placeholderColorSeed ?? '', 75, 85);

  const viewName = useMemo(() => {
    return name?.trim()?.charAt(0);
  }, [name]);

  return (
    <div
      className={cn(avatarPlaceholderVariants({ className, size }))}
      style={{ color: fixedColor, backgroundColor: fixedBackgroundColor, ...(style || {}) }}
      {...props}
    >
      {viewName}
    </div>
  );
};

export default AvatarPlaceholder;
