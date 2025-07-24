import type { PropsWithChildren } from 'react';
import { BaseTemplate } from '@/templates/base-template';
import ProtectedTemplate from '@/templates/protected-template';
import { getSidebarToggleServer } from '@/utils/server/cookie-sidebar';
import dynamic from 'next/dynamic';

const ConfirmModalProvider = dynamic(() => import('@/contexts/confirm-modal-provider'));

export default async function Layout({ children }: PropsWithChildren) {
  const value = await getSidebarToggleServer();
  return (
    <ProtectedTemplate>
      <ConfirmModalProvider>
        <BaseTemplate sidebarInit={value}>
          {children}
        </BaseTemplate>
      </ConfirmModalProvider>
    </ProtectedTemplate>
  );
}
