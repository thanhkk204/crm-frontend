'use client';

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useGetWidgetAgentProvider } from '@/contexts/widget-agent-provider';
import { ChatbotButton } from './chatbot-button';
import { ChatbotPopup } from './chatbot-popup';

export function ChatbotWidget() {
  const { widgetAgent } = useGetWidgetAgentProvider();
  const [isOpen, setIsOpen] = useState(
    () => widgetAgent?.widgetAutoOpen ?? false,
  );
  const [isMinimized, setIsMinimized] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const handleToggle = async () => {
    if (isClosing) {
      return;
    } // Prevent interaction during closing animation

    setIsAnimating(true);
    setIsOpen(prev => !prev);
    setUnreadCount(0);
    setTimeout(() => setIsAnimating(false), 300);
  };

  useEffect(() => {
    if (mounted) {
      return;
    }
    // eslint-disable-next-line react-hooks-extra/no-direct-set-state-in-use-effect
    setMounted(true);
  }, [mounted]);

  const handleClose = async () => {
    if (isClosing) {
      return;
    } // Prevent multiple close calls

    setIsClosing(true);
    setIsAnimating(true);

    if (isMinimized) {
      // If minimized, close immediately without popup animation
      setIsOpen(false);
      setIsMinimized(false);
      setIsClosing(false);
      setIsAnimating(false);
    } else {
      // If expanded, animate popup close then hide
      setTimeout(() => {
        setIsOpen(false);
        setIsMinimized(false);
        setIsClosing(false);
        setIsAnimating(false);
      }, 200);
    }
  };

  const handleNewMessage = () => {
    if (!isOpen || isMinimized) {
      setUnreadCount(prev => prev + 1);
    }
  };

  if (!mounted) {
    return null;
  }

  return createPortal(
    <>
      {widgetAgent?.isWidgetEnabled && (
        <>
          {/* Button shows when closed or minimized */}
          {(!isOpen || isMinimized) && (
            <ChatbotButton
              onClickAction={handleToggle}
              unreadCount={unreadCount}
              isMinimized={isMinimized}
              isAnimating={isAnimating}
              isClosing={isClosing}
            />
          )}

          {/* Popup shows when open and not closing from minimized state */}
          {isOpen && !(isMinimized && isClosing) && (
            <ChatbotPopup
              isMinimized={isMinimized}
              isAnimating={isAnimating}
              isClosing={isClosing}
              onCloseAction={handleClose}
              onNewMessageAction={handleNewMessage}
              unreadCount={unreadCount}
            />
          )}
        </>
      )}
    </>,
    document.body,
  );
}
