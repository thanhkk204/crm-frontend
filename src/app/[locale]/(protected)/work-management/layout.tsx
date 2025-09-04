import type { FC, PropsWithChildren } from 'react';
import ActiveTabProvider from '@/contexts/active-tab-provider';

const LayoutWorkManagement: FC<PropsWithChildren> = ({ children }) => {
  return (<ActiveTabProvider initValue="overview">{children}</ActiveTabProvider>);
};

export default LayoutWorkManagement;
