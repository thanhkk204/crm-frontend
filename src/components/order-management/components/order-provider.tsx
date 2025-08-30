'use client';
import type { FC, PropsWithChildren } from 'react';
import { createContext, use, useCallback, useMemo, useState } from 'react';

type OrderProviderValue = {
  activeTab: string;
  handleActiveTab: (tab: string) => void;
};

const OrderContext = createContext<OrderProviderValue>({
  activeTab: '',
  handleActiveTab: () => {},
});

type OrderProviderProps = {
  defaultValue?: string;
} & PropsWithChildren;

const OrderProvider: FC<OrderProviderProps> = ({
  children,
  defaultValue = 'overview',
}) => {
  const [activeTab, setActiveTab] = useState(defaultValue);

  const handleActiveTab = useCallback((tab: string) => {
    setActiveTab(tab);
  }, []);

  const data = useMemo((): OrderProviderValue => {
    return {
      activeTab,
      handleActiveTab,
    };
  }, [handleActiveTab, activeTab]);

  return <OrderContext value={data}>{children}</OrderContext>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useOrderProvider = () => use(OrderContext);

export default OrderProvider;
