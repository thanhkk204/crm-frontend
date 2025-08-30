import type { FC, PropsWithChildren } from 'react';
import { cn } from '@/utils/cn';

export type ChatbotWrapperMessageProps = {
  isRight?: boolean;
} & PropsWithChildren;

const ChatbotWrapperMessage: FC<ChatbotWrapperMessageProps> = ({
  isRight,
  children,
}) => {
  return (
    <div
      className={cn(
        'flex items-center',
        isRight ? 'justify-end' : 'justify-start',
      )}
    >
      {children}
    </div>
  );
};

export default ChatbotWrapperMessage;
