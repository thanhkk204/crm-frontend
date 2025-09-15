'use client';

import type React from 'react';
import { Badge } from '@/components/shadcn-ui/badge';
import { Button } from '@/components/shadcn-ui/button';
import { cn } from '@/utils/cn';
import { MessageCircle, Sparkles } from 'lucide-react';
import ChatbotWrapper from './chatbot-wrapper';

type ChatbotButtonProps = {
  onClickAction: () => void;
  unreadCount: number;
  isMinimized: boolean;
  isAnimating: boolean;
  isClosing: boolean;
};

export function ChatbotButton({
  onClickAction,
  unreadCount,
  isMinimized,
  isAnimating,
  isClosing,
}: ChatbotButtonProps) {
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (isClosing) {
      return;
    } // Prevent clicks during closing animation

    onClickAction();
  };

  return (
    <ChatbotWrapper className="z-[9999]">
      <div className="relative">
        {/* Notification tooltip with enhanced animations */}
        {isMinimized && unreadCount > 0 && !isClosing && (
          <div
            className={cn(
              'absolute bottom-full right-0 mb-3 px-4 py-2 bg-gradient-to-r from-gray-900 to-gray-800',
              'text-white text-sm rounded-xl shadow-2xl whitespace-nowrap',
              'transform transition-all duration-500 ease-out',
              'animate-in slide-in-from-bottom-2 fade-in-0',
              unreadCount > 0 ? 'animate-bounce' : '',
            )}
          >
            <div className="flex items-center space-x-2">
              <Sparkles className="h-4 w-4 text-yellow-400 animate-pulse" />
              <span className="font-medium">
                {unreadCount}
                {' '}
                tin nhắn mới
              </span>
            </div>
            <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
          </div>
        )}

        {/* Main button with enhanced animations */}
        <Button
          onClick={handleClick}
          disabled={isClosing}
          className={cn(
            'h-16 w-16 rounded-full shadow-xl transition-all duration-300 ease-in-out',
            'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700',
            'border-0 cursor-pointer select-none relative overflow-hidden',
            'transform-gpu', // Enable GPU acceleration
            !isAnimating && !isClosing && 'hover:scale-110 active:scale-95',
            isAnimating && 'scale-105',
            isClosing && 'scale-90 opacity-75',
            unreadCount > 0 && !isAnimating && !isClosing && 'animate-bounce',
            isMinimized && !isClosing && 'shadow-2xl',
            isClosing && 'cursor-not-allowed',
          )}
          type="button"
        >
          {/* Icon with rotation animation */}
          <div
            className={cn(
              'transition-transform duration-300 ease-in-out',
              isAnimating && 'rotate-180',
            )}
          >
            <MessageCircle size={30} className="text-white !size-7" />
          </div>

          {/* Ripple effect on click */}
          {isAnimating && !isClosing && (
            <div className="absolute inset-0 bg-white/20 rounded-full animate-ping" />
          )}

          {/* Closing effect */}
          {isClosing && (
            <div className="absolute inset-0 bg-black/10 rounded-full" />
          )}
        </Button>

        {/* Enhanced badge with animations */}
        {unreadCount > 0 && !isClosing && (
          <div className="absolute -top-2 -right-2">
            <Badge
              className={cn(
                'bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold',
                'px-2 py-1 rounded-full border-2 border-white shadow-lg',
                'transform transition-all duration-300 ease-out',
                'animate-in zoom-in-50 fade-in-0',
                unreadCount > 0 && 'animate-pulse scale-110',
              )}
            >
              <span className="animate-in slide-in-from-left-1">
                {unreadCount > 99 ? '99+' : unreadCount}
              </span>
            </Badge>
          </div>
        )}

        {/* Enhanced pulse effects */}
        {!isClosing && (
          <>
            {unreadCount > 0
              ? (
                  <>
                    <div className="absolute inset-0 rounded-full bg-red-400 animate-ping opacity-30 -z-10" />
                    <div className="absolute inset-0 rounded-full bg-red-300 animate-ping opacity-20 -z-10 animation-delay-150" />
                  </>
                )
              : (
                  <>
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 animate-ping opacity-20 -z-10" />
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 animate-ping opacity-10 -z-10 animation-delay-300" />
                  </>
                )}
          </>
        )}

        {/* Sparkle effects for new messages */}
        {unreadCount > 0 && !isClosing && (
          <div className="absolute -top-1 -left-1 w-3 h-3">
            <Sparkles className="h-3 w-3 text-yellow-400 animate-spin" />
          </div>
        )}
      </div>
    </ChatbotWrapper>
  );
}
