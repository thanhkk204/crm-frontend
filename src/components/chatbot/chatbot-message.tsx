import type { FC, PropsWithChildren } from 'react';
import type { ChatbotWrapperMessageProps } from './chatbot-wrapper-message';
import { cn } from '@/utils/cn';
import MarkdownPreview from '@uiw/react-markdown-preview';
import ChatbotWrapperMessage from './chatbot-wrapper-message';

type ChatbotMessageProps = {
  className?: string;
} & PropsWithChildren
& ChatbotWrapperMessageProps;

const ChatbotMessage: FC<ChatbotMessageProps> = ({
  children,
  isRight,
  className,
}) => {
  return (
    <ChatbotWrapperMessage isRight={isRight}>
      {isRight && (
        <div
          className={cn(
            'px-4 py-2 text-sm rounded-full w-fit bg-[#e9e9e980] text-[#0d0d0d] max-w-[70%]',
            className,
          )}
        >
          {children}
        </div>
      )}

      {!isRight && (
        <MarkdownPreview
          className={cn('bg-transparent [&>*]:text-sm', className)}
          source={children?.toString()}
        />
      )}
    </ChatbotWrapperMessage>
  );
};

export default ChatbotMessage;
