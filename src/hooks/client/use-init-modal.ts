'use client';
import type { IUseInitModalReturn } from '@/types/hooks/use-init-modal';
import { useCallback, useState } from 'react';
import { useDisclosure } from './use-disclosure';

export const useInitModal = <T>(initValue: T): IUseInitModalReturn<T> => {
  const [values, setValues] = useState<T>(initValue);
  const { isOpen, onOpen, onClose } = useDisclosure();

  const handleForm = useCallback(
    (data: T) => {
      setValues(data);
      onOpen();
    },
    [onOpen],
  );

  return {
    isOpen,
    onClose,
    handleForm,
    values,
  };
};
