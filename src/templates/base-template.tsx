import type { FC, PropsWithChildren } from 'react';
import Header from './header';
import Sidebar from './sidebar';

export const BaseTemplate: FC<PropsWithChildren> = ({ children }) => {
  return (
    <div className="w-full text-gray-700 antialiased min-h-dvh">
      <Header />
      <main className="gap-5 [&>:fisrt-child]:flex-shrink-0 flex">
        <Sidebar />
        <div className="w-full flex flex-col">
          {children}
        </div>
      </main>
    </div>
  );
};
