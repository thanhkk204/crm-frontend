'use client';
import type { IUseCopyReturn } from '@/types/hooks';
import copy from 'copy-to-clipboard';
import { useCallback, useEffect, useRef } from 'react';
import { useDisclosure } from './use-disclosure';

export const useCopy = (timer: number = 800): IUseCopyReturn => {
  const { isOpen: isCopy, onClose, onOpenChange } = useDisclosure(false);
  const timeOut = useRef<NodeJS.Timeout>(undefined);

  useEffect(() => {
    if (isCopy) {
      timeOut.current = setTimeout(() => {
        onClose();
      }, timer);
    }

    return () => {
      clearTimeout(timeOut.current);
    };
  }, [isCopy, onClose, timer]);

  const handleCopy = useCallback(
    (text: string) => {
      onOpenChange(copy(text));
    },
    [onOpenChange],
  );

  return { isCopy, onOpenChange, onClose, handleCopy };
};
