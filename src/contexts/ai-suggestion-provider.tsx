'use client';
import type { ReactNode } from 'react';
import { createContext, use, useCallback, useMemo, useState } from 'react';

type PageIndexProps = 'WORK-MANAGEMENT' | 'CUSTOMER' | 'SALE-ACTIVITY';
type AiSuggestionContextType = {
  hide: (page: PageIndexProps) => void;
  show: (page: PageIndexProps) => void;
  isSaleActivityOpen: boolean;
  isCustomerOpen: boolean;
  isWorkManagementOpen: boolean;
};

const AiSuggestionContext = createContext<AiSuggestionContextType | undefined>(
  undefined,
);

export const AiSuggestionProvider = ({ children }: { children: ReactNode }) => {
  const [isSaleActivityOpen, setIsSaleActivityOpen] = useState(true);
  const [isCustomerOpen, setIsCustomerOpen] = useState(true);
  const [isWorkManagementOpen, setIsWorkManagementOpen] = useState(true);

  const hide = useCallback((page: PageIndexProps) => {
    switch (page) {
      case 'SALE-ACTIVITY':
        setIsSaleActivityOpen(false);
        break;
      case 'CUSTOMER':
        setIsCustomerOpen(false);
        break;
      case 'WORK-MANAGEMENT':
        setIsWorkManagementOpen(false);
        break;
    }
  }, []);

  const show = useCallback((page: PageIndexProps) => {
    switch (page) {
      case 'SALE-ACTIVITY':
        setIsSaleActivityOpen(true);
        break;
      case 'CUSTOMER':
        setIsCustomerOpen(true);
        break;
      case 'WORK-MANAGEMENT':
        setIsWorkManagementOpen(true);
        break;
    }
  }, []);

  const values = useMemo(
    () => ({
      isSaleActivityOpen,
      isCustomerOpen,
      isWorkManagementOpen,
      hide,
      show,
    }),
    [isSaleActivityOpen, isCustomerOpen, isWorkManagementOpen, hide, show],
  );

  return (
    <AiSuggestionContext value={values}>
      {children}
    </AiSuggestionContext>
  );
};

export const useAiSuggestion = () => {
  const context = use(AiSuggestionContext);
  if (!context) {
    throw new Error('useAiSuggestion must be used within AiSuggestionProvider');
  }
  return context;
};
