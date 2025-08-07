'use client';

import type React from 'react';

import { Badge } from '@/components/shadcn-ui/badge';
import { Button } from '@/components/shadcn-ui/button';
import { Card, CardContent, CardHeader } from '@/components/shadcn-ui/card';
import { Input } from '@/components/shadcn-ui/input';
import { ScrollArea } from '@/components/shadcn-ui/scroll-area';
import { cn } from '@/utils/cn';
import { Bot, ChevronDown, Minimize2, Send, Sparkles, User, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

// Define a type for messages
type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
};

type ChatbotPopupProps = {
  isMinimized: boolean;
  isAnimating: boolean;
  isClosing: boolean;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  onNewMessage: () => void;
  unreadCount: number;
};

export function ChatbotPopup({
  isMinimized,
  isAnimating,
  isClosing,
  onClose,
  onMinimize,
  onMaximize,
  onNewMessage,
  unreadCount,
}: ChatbotPopupProps) {
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const [lastMessageCount, setLastMessageCount] = useState(1);
  const [showContent, setShowContent] = useState(!isMinimized);

  // State for messages and input, replacing useChat
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        '👋 Xin chào! Tôi là trợ lý AI của bạn. Tôi có thể giúp gì cho bạn hôm nay?\n\n🚀 **Khả năng của tôi:**\n• Trả lời câu hỏi về dịch vụ\n• Hỗ trợ kỹ thuật\n• Giải đáp thắc mắc chung\n• Hỗ trợ real-time',
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false); // Replaces isLoading

  // Handle content visibility with animation timing
  useEffect(() => {
    let timer: NodeJS.Timeout | undefined;
    if (isMinimized || isClosing) {
      timer = setTimeout(() => setShowContent(false), 0);
    } else {
      timer = setTimeout(() => setShowContent(true), 150);
    }
    return () => {
      if (timer) {
        clearTimeout(timer);
      }
    };
  }, [isMinimized, isClosing]);

  // Track new messages
  useEffect(() => {
    if (messages.length > lastMessageCount) {
      const newMessages = messages.slice(lastMessageCount);
      const hasAssistantMessage = newMessages.some(msg => msg.role === 'assistant');

      if (hasAssistantMessage) {
        onNewMessage();
      }
      setLastMessageCount(messages.length);
    }
  }, [messages, lastMessageCount, onNewMessage]);

  // Auto scroll with smooth animation
  useEffect(() => {
    if (scrollAreaRef.current && !isMinimized && !isClosing) {
      const scrollContainer = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollContainer) {
        scrollContainer.scrollTo({
          top: scrollContainer.scrollHeight,
          behavior: 'smooth',
        });
      }
    }
  }, [messages, isMinimized, isClosing]);

  const quickActions = [
    { label: 'Bắt đầu', message: 'Làm thế nào để bắt đầu?', icon: '🚀' },
    { label: 'Giá cả', message: 'Bảng giá của bạn như thế nào?', icon: '💰' },
    { label: 'Hỗ trợ', message: 'Tôi cần hỗ trợ kỹ thuật', icon: '🛠️' },
    { label: 'Tính năng', message: 'Cho tôi biết về các tính năng', icon: '⭐' },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isClosing || !input.trim()) {
      return;
    }

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: input.trim(),
    };
    setMessages(prevMessages => [...prevMessages, userMessage]);
    setInput('');
    setIsTyping(true); // Show typing indicator

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        content: `Chào bạn! Bạn vừa hỏi về "${userMessage.content}". Đây là câu trả lời mô phỏng từ AI: Chúng tôi luôn sẵn lòng hỗ trợ bạn!`,
      };
      setMessages(prevMessages => [...prevMessages, aiResponse]);
      setIsTyping(false); // Hide typing indicator
    }, 1500); // Simulate 1.5 seconds delay for AI response
  };

  const handleQuickAction = (message: string) => {
    if (isClosing) {
      return;
    }

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: message,
    };
    setMessages(prevMessages => [...prevMessages, userMessage]);
    setInput(''); // Clear input if any
    setIsTyping(true); // Show typing indicator

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        content: `Tuyệt vời! Bạn đã chọn "${message}". Đây là thông tin chi tiết về yêu cầu của bạn: Chúng tôi sẽ cung cấp giải pháp tốt nhất cho bạn.`,
      };
      setMessages(prevMessages => [...prevMessages, aiResponse]);
      setIsTyping(false); // Hide typing indicator
    }, 1500); // Simulate 1.5 seconds delay for AI response
  };

  return (
    <div className="fixed bottom-24 right-6 w-96 max-w-[calc(100vw-2rem)] z-[9998]">
      <Card
        className={cn(
          'shadow-2xl border-0 overflow-hidden bg-white/95 backdrop-blur-sm',
          'transform transition-all duration-300 ease-out',
          !isClosing && 'animate-in slide-in-from-bottom-4 fade-in-0',
          isClosing && 'animate-out slide-out-to-bottom-4 fade-out-0',
          isMinimized ? 'h-20 scale-95' : 'h-[37rem] scale-100',
          isAnimating && 'transition-all duration-300',
        )}
      >
        {/* Header with enhanced animations */}
        <CardHeader
          className={cn(
            'bg-gradient-to-r from-blue-500 via-purple-500 to-blue-600 text-white p-4',
            'transform transition-all duration-300 ease-out',
            isMinimized && !isClosing && 'cursor-pointer hover:from-blue-600 hover:to-purple-700',
            isClosing && 'opacity-75',
          )}
          onClick={isMinimized && !isClosing ? onMaximize : undefined}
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
                <h3 className={cn('font-semibold text-lg transition-all duration-300', isMinimized && 'text-base')}>
                  Trợ lý AI
                </h3>
                <div className="flex items-center space-x-2">
                  <p
                    className={cn('text-blue-100 text-sm transition-opacity duration-300', isMinimized && 'opacity-70')}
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
              {isMinimized && !isClosing && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    onMaximize();
                  }}
                  className="text-white hover:bg-white/20 h-8 w-8 p-0 animate-in zoom-in-50"
                  type="button"
                >
                  <ChevronDown className="h-4 w-4 rotate-180" />
                </Button>
              )}
              {!isMinimized && !isClosing && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onMinimize}
                  className="text-white hover:bg-white/20 h-8 w-8 p-0"
                  type="button"
                >
                  <Minimize2 className="h-4 w-4" />
                </Button>
              )}
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                disabled={isClosing}
                className={cn('text-white hover:bg-white/20 h-8 w-8 p-0', isClosing && 'opacity-50 cursor-not-allowed')}
                type="button"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>

        {/* Content with fade animation */}
        {showContent && !isMinimized && !isClosing && (
          <CardContent
            className={cn(
              'p-0 flex flex-col h-[calc(37rem-5rem)]',
              'animate-in fade-in-0 slide-in-from-top-2 duration-300',
            )}
          >
            {/* Messages */}
            <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
              <div className="space-y-4">
                {messages.map((message, index) => (
                  <div
                    key={message.id}
                    className={cn(
                      'flex items-start space-x-3 animate-in fade-in-0 slide-in-from-bottom-1',
                      message.role === 'user' ? 'flex-row-reverse space-x-reverse' : '',
                    )}
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <div
                      className={cn(
                        'flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center',
                        'transition-all duration-200 hover:scale-110',
                        message.role === 'user' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-600',
                      )}
                    >
                      {message.role === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                    </div>
                    <div className={cn('flex-1 max-w-[80%]', message.role === 'user' ? 'text-right' : '')}>
                      <div
                        className={cn(
                          'inline-block p-3 rounded-lg text-sm whitespace-pre-wrap',
                          'transition-all duration-200 hover:shadow-md',
                          message.role === 'user'
                            ? 'bg-blue-500 text-white rounded-br-sm'
                            : 'bg-gray-100 text-gray-800 rounded-bl-sm',
                        )}
                      >
                        {message.content}
                      </div>
                    </div>
                  </div>
                ))}

                {isTyping && (
                  <div className="flex items-start space-x-3 animate-in fade-in-0">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center">
                      <Bot className="h-4 w-4" />
                    </div>
                    <div className="bg-gray-100 text-gray-800 p-3 rounded-lg rounded-bl-sm">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                        <div
                          className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                          style={{ animationDelay: '0.1s' }}
                        />
                        <div
                          className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                          style={{ animationDelay: '0.2s' }}
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>

            {/* Quick Actions with staggered animations */}
            {messages.length <= 1 && (
              <div className="p-4 border-t bg-gray-50/80 backdrop-blur-sm animate-in fade-in-0 slide-in-from-bottom-2">
                <p className="text-xs text-gray-500 mb-2">Hành động nhanh:</p>
                <div className="flex flex-wrap gap-2">
                  {quickActions.map((action, index) => (
                    <Badge
                      key={action.label}
                      variant="secondary"
                      className={cn(
                        'cursor-pointer hover:bg-blue-100 hover:text-blue-700 transition-all duration-200',
                        'hover:scale-105 active:scale-95 animate-in zoom-in-50 fade-in-0',
                      )}
                      style={{ animationDelay: `${index * 100}ms` }}
                      onClick={() => handleQuickAction(action.message)}
                    >
                      <span className="mr-1">{action.icon}</span>
                      {action.label}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Input with enhanced styling */}
            <div className="p-4 border-t bg-white/80 backdrop-blur-sm animate-in fade-in-0 slide-in-from-bottom-1">
              <form onSubmit={handleFormSubmit} className="flex space-x-2">
                <Input
                  value={input}
                  onChange={handleInputChange}
                  placeholder="Nhập tin nhắn của bạn..."
                  className="flex-1 transition-all duration-200 focus:ring-2 focus:ring-blue-400"
                  disabled={isTyping || isClosing}
                />
                <Button
                  type="submit"
                  size="sm"
                  disabled={isTyping || !input.trim() || isClosing}
                  className={cn(
                    'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700',
                    'transition-all duration-200 hover:scale-105 active:scale-95',
                    'disabled:opacity-50 disabled:cursor-not-allowed',
                  )}
                >
                  <Send className="h-4 w-4" />
                </Button>
              </form>
              <p className="text-xs text-gray-400 mt-2 text-center">Được hỗ trợ bởi AI • Nhấn Ctrl+Q để mở nhanh</p>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  );
}
