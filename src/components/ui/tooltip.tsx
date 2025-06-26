'use client';
import type {
  TooltipContentProps,
  TooltipProviderProps,
  TooltipProps as TooltipShadcnProps,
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
  tooltipProps?: Omit<TooltipShadcnProps, 'children'>;
} & TooltipProviderProps;

const Tooltip: FC<TooltipsProps> = ({
  children,
  content,
  contentProps,
  disabled,
  classNameTrigger,
  tooltipProps,
  ...props
}) => {
  return (
    <TooltipProvider {...props}>
      <TooltipShadcn {...tooltipProps}>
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
