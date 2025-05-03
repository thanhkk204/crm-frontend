import type { FC, PropsWithChildren } from 'react';
import SidebarToggleProvider from '@/contexts/sidebar-toggle-provider';
import ContentTemplate from './content-template';
import Header from './header';

type BaseTemplateProps = {
  sidebarInit?: boolean;
} & PropsWithChildren;

export const BaseTemplate: FC<BaseTemplateProps> = ({ children, sidebarInit }) => {
  return (
    <SidebarToggleProvider initShow={sidebarInit}>
      <div className="w-full text-gray-700 antialiased min-h-dvh">
        <Header />
        <ContentTemplate>{children}</ContentTemplate>
      </div>
    </SidebarToggleProvider>

  );
};
