'use client';
import type { FC, PropsWithChildren } from 'react';
import { useSidebarToggle } from '@/contexts/sidebar-toggle-provider';
import { cn } from '@/utils/cn';
import Sidebar from './sidebar';

const ContentTemplate: FC<PropsWithChildren> = ({ children }) => {
  const { size } = useSidebarToggle();
  return (
    <main className="lg:gap-5 [&>:fisrt-child]:flex-shrink-0 grid max-lg:!grid-cols-1 w-full transition-all duration-300" style={{ gridTemplateColumns: `${size}px minmax(0, 1fr)` }}>
      <Sidebar />
      <div className={cn('py-7 pr-5 max-lg:pl-5')}>
        {children}
      </div>
    </main>

  );
};

export default ContentTemplate;
