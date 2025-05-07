'use client';
import type { IUseDisclosureReturn } from '@/types/hooks/use-disclosure';
import { useCallback, useState } from 'react';

export const useDisclosure = (initOpen?: boolean): IUseDisclosureReturn => {
  const [isOpen, setIsOpen] = useState(!!initOpen);

  const onOpen = useCallback(() => {
    setIsOpen(true);
  }, []);

  const onClose = useCallback(() => {
    setIsOpen(false);
  }, []);

  const onOpenChange = useCallback(() => {
    const action = isOpen ? onClose : onOpen;
    action();
  }, [isOpen, onOpen, onClose]);

  return {
    isOpen,
    onOpen,
    onClose,
    onOpenChange,
  };
};
