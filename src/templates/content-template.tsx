'use client';
import type { FC, PropsWithChildren } from 'react';
import { useSidebarToggle } from '@/contexts/sidebar-toggle-provider';
import { cn } from '@/utils/cn';
import Header from './header';
import Sidebar from './sidebar';

const ContentTemplate: FC<PropsWithChildren> = ({ children }) => {
  const { size } = useSidebarToggle();
  return (
    <>
      <Sidebar />
      <div
        className="w-full text-gray-700 antialiased min-h-dvh grid max-lg:!grid-cols-1 transition-all duration-300"
        style={{ gridTemplateColumns: `${size}px minmax(0, 1fr)` }}

      >
        <div></div>
        <main className="[&>:fisrt-child]:flex-shrink-0 max-lg:!pl-0 w-full">
          <Header />
          <div className={cn('py-7 pr-5 sm:pl-5')}>
            {children}
          </div>
        </main>
      </div>
    </>
  );
};

export default ContentTemplate;
