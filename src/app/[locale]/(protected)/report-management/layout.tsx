import type { FC, PropsWithChildren } from 'react';
import OrderProvider from '@/components/order-management/components/order-provider';

const LayoutReport: FC<PropsWithChildren> = ({ children }) => {
  return (<OrderProvider>{children}</OrderProvider>);
};

export default LayoutReport;
