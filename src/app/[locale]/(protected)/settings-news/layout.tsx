import type { FC, PropsWithChildren } from 'react';
import ActiveTabProvider from '@/contexts/active-tab-provider';

const LayoutSetting: FC<PropsWithChildren> = ({ children }) => {
  return (
    <ActiveTabProvider
      initValue="company"
      initSubTab="employee"
    >
      {children}
    </ActiveTabProvider>
  );
};

export default LayoutSetting;
