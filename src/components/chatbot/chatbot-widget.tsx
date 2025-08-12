'use client';

import { useGetWidgetAgentProvider } from '@/contexts/widget-agent-provider';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChatbotButton } from './chatbot-button';
import { ChatbotPopup } from './chatbot-popup';

export function ChatbotWidget() {
  const { widgetAgent } = useGetWidgetAgentProvider();
  const [isOpen, setIsOpen] = useState(() => widgetAgent?.widgetAutoOpen ?? false);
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

    if (!isOpen) {
      // Opening chat
      setIsOpen(true);
      setIsMinimized(false);
      setUnreadCount(0);
    } else if (isMinimized) {
      // Expanding from minimized
      setIsMinimized(false);
      setUnreadCount(0);
    } else {
      // Minimizing
      setIsMinimized(true);
    }

    // Reset animation state after transition
    setTimeout(() => setIsAnimating(false), 300);
  };

  useEffect(() => {
    if (mounted) {
      return;
    }
    // eslint-disable-next-line react-hooks-extra/no-direct-set-state-in-use-effect
    setMounted(true);

    // Add keyboard shortcut
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === 'q') {
        e.preventDefault();
        handleToggle();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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

  const handleMinimize = () => {
    if (isClosing) {
      return;
    }

    setIsAnimating(true);
    setIsMinimized(true);
    setTimeout(() => setIsAnimating(false), 300);
  };

  const handleMaximize = () => {
    if (isClosing) {
      return;
    }

    setIsAnimating(true);
    setIsMinimized(false);
    setUnreadCount(0);
    setTimeout(() => setIsAnimating(false), 300);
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
          onMinimizeAction={handleMinimize}
          onMaximizeAction={handleMaximize}
          onNewMessageAction={handleNewMessage}
          unreadCount={unreadCount}
        />
      )}
    </>,
    document.body,
  );
}
