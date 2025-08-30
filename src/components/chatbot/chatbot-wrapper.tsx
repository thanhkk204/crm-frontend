'use client';
import type { FC, HTMLProps, PropsWithChildren } from 'react';
import { useGetWidgetAgentProvider } from '@/contexts/widget-agent-provider';
import { cn } from '@/utils/cn';

const objectPosition = {
  BOTTOM_RIGHT: 'bottom-6 right-6',
  BOTTOM_LEFT: 'bottom-6 left-6',
  TOP_RIGHT: 'top-6 right-6',
  TOP_LEFT: 'top-6 left-6',
};

type ChatbotWrapperProps = {} & PropsWithChildren & HTMLProps<HTMLDivElement>;

const ChatbotWrapper: FC<ChatbotWrapperProps> = ({
  children,
  className,
  ...props
}) => {
  const { widgetAgent } = useGetWidgetAgentProvider();
  // Get position class based on widget position setting
  const position
    = objectPosition[
      (widgetAgent?.widgetPosition as keyof typeof objectPosition)
      ?? 'BOTTOM_RIGHT'
    ];

  return (
    <div className={cn('fixed', className, position)} {...props}>
      {children}
    </div>
  );
};

export default ChatbotWrapper;
