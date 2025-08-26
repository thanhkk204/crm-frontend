'use client';
import type { VariantProps } from 'class-variance-authority';
import type { FC, PropsWithChildren, ReactNode } from 'react';
import { cn } from '@/utils/cn';
import { cva } from 'class-variance-authority';
import { useTranslations } from 'next-intl';
import Tooltip from '../ui/tooltip';

const actionVariants = cva(
  'data-[disabled=true]:opacity-50 cursor-pointer select-none',
  {
    variants: {
      variant: {
        blue: 'text-blue-500',
        red: 'text-red-500',
        orange: 'text-orange-500',
        primary: 'text-primary-foreground',
        green: 'text-green-500',
        indigo: 'text-indigo-500',
        purple: 'text-purple-500',
      },
    },
  },
);

export type ActionBaseProps = {
  content?: ReactNode;
  disabled?: boolean;
  classNameTrigger?: string;
  enabled?: boolean;
} & PropsWithChildren & VariantProps<typeof actionVariants>;

const ActionBase: FC<ActionBaseProps> = ({
  children,
  content,
  disabled,
  variant,
  classNameTrigger,
  enabled = true,
}) => {
  const t = useTranslations();
  return (
    <>
      {enabled && (
        <Tooltip
          disabled={disabled}
          delayDuration={0}
          skipDelayDuration={0}
          content={t(`${content}` as any)}
          disableHoverableContent
          classNameTrigger={cn(
            actionVariants({
              variant,
              className: classNameTrigger,
            }),
          )}
        >
          {children}
        </Tooltip>
      )}
    </>
  );
};

export default ActionBase;
