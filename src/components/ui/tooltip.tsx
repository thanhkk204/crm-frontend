'use client';
import type {
  TooltipContentProps,
  TooltipProviderProps,
} from '@radix-ui/react-tooltip';
import type { FC, ReactNode } from 'react';
import { cn } from '@/utils/cn';
import {
  TooltipContent,
  TooltipProvider,
  Tooltip as TooltipShadcn,
  TooltipTrigger,
} from '../shadcn-ui/tooltip';

export type TooltipsProps = {
  content?: ReactNode;
  contentProps?: Omit<TooltipContentProps, 'children'>;
  disabled?: boolean;
  classNameTrigger?: string;
} & TooltipProviderProps;

const Tooltip: FC<TooltipsProps> = ({
  children,
  content,
  contentProps,
  disabled,
  classNameTrigger,
  ...props
}) => {
  return (
    <TooltipProvider {...props}>
      <TooltipShadcn>
        <TooltipTrigger asChild>
          <div
            data-disabled={disabled}
            className={cn(
              'data-[disabled=true]:pointer-events-none data-[disabled=true]:cursor-default',
              classNameTrigger,
            )}
          >
            {children}
          </div>
        </TooltipTrigger>
        <TooltipContent {...contentProps}>{content}</TooltipContent>
      </TooltipShadcn>
    </TooltipProvider>
  );
};

export default Tooltip;
