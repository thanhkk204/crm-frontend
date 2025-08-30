'use client';

import type { ChatResponseType } from '@/generated/graphql';

import type React from 'react';
import { Badge } from '@/components/shadcn-ui/badge';
import { Button } from '@/components/shadcn-ui/button';
import { Card, CardContent, CardHeader } from '@/components/shadcn-ui/card';
import { Input } from '@/components/shadcn-ui/input';
import { ScrollArea } from '@/components/shadcn-ui/scroll-area';
import { useGetWidgetAgentProvider } from '@/contexts/widget-agent-provider';
import { useChatWithAgentMutation } from '@/generated/graphql';
import { randomUUID } from '@/utils/clients/functions';
import { getChatBotSessionId } from '@/utils/clients/session';
import { cn } from '@/utils/cn';
import { IconChevronDown } from '@tabler/icons-react';
import { unionBy } from 'lodash-es';
import { Bot, Send, Sparkles, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import ChatbotActionAddLead from './actions/chatbot-action-add-lead';
import ChatbotActionAddTask from './actions/chatbot-action-add-task';
import ChatbotActionContractAi from './actions/chatbot-action-contract-ai';
import ChatbotActionLeadDistribution from './actions/chatbot-action-lead-distribution';
import ChatbotActionMessage from './actions/chatbot-action-message';
import ChatbotActionProduct from './actions/chatbot-action-product';
import ChatbotActionRemind from './actions/chatbot-action-remind';
import ChatbotActionReport from './actions/chatbot-action-report';
import ChatbotActionSendOffers from './actions/chatbot-action-send-offers';
import ChatbotMessage from './chatbot-message';
import ChatbotTyping from './chatbot-typing';
import ChatbotWrapper from './chatbot-wrapper';
import ChatbotWrapperMessage from './chatbot-wrapper-message';

type ChatbotPopupProps = {
  isMinimized: boolean;
  isAnimating: boolean;
  isClosing: boolean;
  onCloseAction: () => void;
  onNewMessageAction: () => void;
  unreadCount: number;
};

export function ChatbotPopup({
  isMinimized,
  isAnimating,
  isClosing,
  onCloseAction,
  onNewMessageAction,
  unreadCount,
}: ChatbotPopupProps) {
  const { widgetAgent } = useGetWidgetAgentProvider();
  const [agentId, setAgentId] = useState('');
  const [sessionId, setSessionId] = useState(() => {
    return getChatBotSessionId() || '';
  });
  const [chatWithAI, { loading }] = useChatWithAgentMutation();
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const [lastMessageCount, setLastMessageCount] = useState(1);
  const [isCollapse, setIsCollapse] = useState(false);

  // State for messages and input, replacing useChat
  const [messages, setMessages] = useState<ChatResponseType[]>([]);
  const [input, setInput] = useState('');

  const isDisabled = !input || !agentId || loading;

  // Set default agent when data is loaded
  useEffect(() => {
    const newAgentId = widgetAgent?.id;
    if (newAgentId && !agentId) {
      // Set the agent as default
      // eslint-disable-next-line react-hooks-extra/no-direct-set-state-in-use-effect
      setAgentId(newAgentId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [widgetAgent]);

  // Track new messages
  useEffect(() => {
    if (messages.length > lastMessageCount) {
      const newMessages = messages.slice(lastMessageCount);
      const hasAssistantMessage = newMessages.some(
        msg => msg.role === 'assistant',
      );

      if (hasAssistantMessage) {
        onNewMessageAction();
      }
      // eslint-disable-next-line react-hooks-extra/no-direct-set-state-in-use-effect
      setLastMessageCount(messages.length);
    }
  }, [messages, lastMessageCount, onNewMessageAction]);

  // Auto scroll with smooth animation
  useEffect(() => {
    if (scrollAreaRef.current && !isMinimized && !isClosing) {
      const scrollContainer = scrollAreaRef.current.querySelector(
        '[data-radix-scroll-area-viewport]',
      );
      if (scrollContainer) {
        scrollContainer.scrollTo({
          top: scrollContainer.scrollHeight,
          behavior: 'smooth',
        });
      }
    }
  }, [messages, isMinimized, isClosing]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const handleSetMessage = useCallback((newMsg: ChatResponseType) => {
    setMessages((prev) => {
      return unionBy([...prev, newMsg], 'messageId');
    });
  }, []);

  const handleChatWithAgent = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const value = input?.trim();
      if (!input || isDisabled) {
        return;
      }
      handleSetMessage({
        content: value,
        messageId: randomUUID(),
        processingTime: 0,
        role: 'user',
        sessionId,
      });
      setInput('');
      chatWithAI({
        variables: {
          request: {
            agentId,
            message: value,
            ...(sessionId && { sessionId }),
          },
        },
        onCompleted: (data) => {
          const newSessionId = data?.chatWithAgent?.sessionId;
          setSessionId(newSessionId);
          handleSetMessage(data?.chatWithAgent);
          // !sessionId && refetch();
        },
      });
    },
    [isDisabled, chatWithAI, input, agentId, sessionId, handleSetMessage],
  );

  useEffect(() => {
    const keydownFuc = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === 'q') {
        setIsCollapse(prev => !prev);
      }
    };
    document.addEventListener('keydown', keydownFuc);
    return () => {
      document.removeEventListener('keydown', keydownFuc);
    };
  }, []);

  return (
    <ChatbotWrapper className="w-96 max-w-[calc(100vw-2rem)] z-40">
      <Card
        className={cn(
          'shadow-2xl border-0 overflow-hidden bg-white/95 backdrop-blur-sm',
          'transform transition-all duration-300 ease-out',
          !isClosing && 'animate-in slide-in-from-bottom-4 fade-in-0',
          isClosing && 'animate-out slide-out-to-bottom-4 fade-out-0',
          isAnimating && 'transition-all duration-300',
        )}
      >
        {/* Header with enhanced animations */}
        <CardHeader
          className={cn(
            'bg-gradient-to-r from-blue-500 via-purple-500 to-blue-600 text-white p-4',
            'transform transition-all duration-300 ease-out',
            isMinimized
            && !isClosing
            && 'cursor-pointer hover:from-blue-600 hover:to-purple-700',
            isClosing && 'opacity-75',
          )}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div
                className={cn(
                  'relative transition-transform duration-300',
                  isAnimating && !isClosing && 'rotate-12 scale-110',
                )}
              >
                <Bot className="h-8 w-8" />
                <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white animate-pulse" />
              </div>
              <div className="flex-1">
                <h3
                  className={cn(
                    'font-semibold text-lg transition-all duration-300',
                    isMinimized && 'text-base',
                  )}
                >
                  Trợ lý AI
                </h3>
                <div className="flex items-center space-x-2">
                  <p
                    className={cn(
                      'text-blue-100 text-sm transition-opacity duration-300',
                      isMinimized && 'opacity-70',
                    )}
                  >
                    Đang online
                  </p>
                  {isMinimized && unreadCount > 0 && !isClosing && (
                    <Badge
                      className={cn(
                        'bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs px-2 py-0.5',
                        'animate-in slide-in-from-right-2 fade-in-0',
                        'animate-pulse scale-105',
                      )}
                    >
                      <Sparkles className="h-3 w-3 mr-1" />
                      {unreadCount}
                      {' '}
                      mới
                    </Badge>
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={onCloseAction}
                disabled={isClosing}
                className={cn(
                  'text-white hover:bg-white/20 h-8 w-8 p-0',
                  isClosing && 'opacity-50 cursor-not-allowed',
                )}
                type="button"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>

        {/* Content with fade animation */}
        {!isClosing && (
          <CardContent
            className={cn(
              'p-0 flex flex-col h-[calc(37rem-5rem)]',
              'animate-in fade-in-0 slide-in-from-top-2 duration-300',
            )}
          >
            {/* Messages */}
            <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
              <div className="space-y-4">
                {messages?.map((msg) => {
                  const messageId = msg?.messageId;
                  const isUser = msg?.role === 'user';
                  return (
                    <ChatbotMessage key={messageId} isRight={isUser}>
                      {msg?.content}
                    </ChatbotMessage>
                  );
                })}
              </div>

              {loading && (
                <ChatbotWrapperMessage>
                  <ChatbotTyping />
                </ChatbotWrapperMessage>
              )}
            </ScrollArea>

            <div className="p-4 border-t bg-gray-50/80 backdrop-blur-sm animate-in fade-in-0 slide-in-from-bottom-2">
              <div className="flex justify-between gap-5 items-center mb-2">
                <p className="text-xs text-gray-500">Hành động nhanh:</p>
                <Button
                  size="sm"
                  variant="secondary"
                  className="h-6 bg-gray-100 border hover:bg-gray-200"
                  onClick={() => setIsCollapse(prev => !prev)}
                >
                  {!isCollapse ? 'Thu gọn' : 'Mở rộng'}
                  {' '}
                  <IconChevronDown
                    size={18}
                    className={cn(
                      'transition-all duration-75',
                      !isCollapse && 'rotate-180',
                    )}
                  />
                </Button>
              </div>
              <div
                className={cn(
                  'grid gap-2 transition-all duration-300 ease-in-out',
                  isCollapse
                    ? 'h-8 overflow-hidden grid-cols-2'
                    : 'grid-cols-3',
                )}
              >
                <ChatbotActionAddLead />
                <ChatbotActionAddTask />
                <ChatbotActionReport />
                <ChatbotActionMessage />
                <ChatbotActionRemind />
                <ChatbotActionProduct />
                <ChatbotActionContractAi />
                <ChatbotActionLeadDistribution />
                <ChatbotActionSendOffers />
              </div>
            </div>

            {/* Input with enhanced styling */}
            <div className="p-4 border-t bg-white/80 backdrop-blur-sm animate-in fade-in-0 slide-in-from-bottom-1">
              <form onSubmit={handleChatWithAgent} className="flex space-x-2">
                <Input
                  value={input}
                  onChange={handleInputChange}
                  placeholder="Nhập tin nhắn của bạn..."
                  className="flex-1 transition-all duration-200 focus:ring-2 focus:ring-blue-400"
                  disabled={isClosing}
                />
                <Button
                  type="submit"
                  size="sm"
                  disabled={!input.trim() || isClosing}
                  className={cn(
                    'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700',
                    'transition-all duration-200 hover:scale-105 active:scale-95',
                    'disabled:opacity-50 disabled:cursor-not-allowed',
                  )}
                >
                  <Send className="h-4 w-4" />
                </Button>
              </form>
              <p className="text-xs text-gray-400 mt-2 text-center">
                Được hỗ trợ bởi AI • Nhấn Ctrl+Q để mở nhanh
              </p>
            </div>
          </CardContent>
        )}
      </Card>
    </ChatbotWrapper>
  );
}
