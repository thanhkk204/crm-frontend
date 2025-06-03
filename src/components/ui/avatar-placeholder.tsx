import type { VariantProps } from 'class-variance-authority';
import type { FC } from 'react';
import { cn } from '@/utils/cn';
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
  className?: string;
} & VariantProps<typeof avatarPlaceholderVariants>;

const AvatarPlaceholder: FC<AvatarPlaceholderProps> = ({ name, className, size }) => {
  const viewName = useMemo(() => {
    return name?.[0];
  }, [name]);

  return <div className={cn(avatarPlaceholderVariants({ className, size }))}>{viewName}</div>;
};

export default AvatarPlaceholder;
