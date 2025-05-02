import type { FC, PropsWithChildren } from 'react';
import SidebarToggleProvider from '@/contexts/sidebar-toggle-provider';
import Header from './header';
import Sidebar from './sidebar';

type BaseTemplateProps = {
  sidebarInit?: boolean;
} & PropsWithChildren;

export const BaseTemplate: FC<BaseTemplateProps> = ({ children, sidebarInit }) => {
  return (
    <SidebarToggleProvider initShow={sidebarInit}>
      <div className="w-full text-gray-700 antialiased min-h-dvh">
        <Header />
        <main className="gap-5 [&>:fisrt-child]:flex-shrink-0 flex">
          <Sidebar />
          <div className="w-full flex flex-col">
            {children}
          </div>
        </main>
      </div>
    </SidebarToggleProvider>

  );
};
