import type { PropsWithChildren } from 'react';
import { BaseTemplate } from '@/templates/base-template';
import ProtectedTemplate from '@/templates/protected-template';
import { getSidebarToggleServer } from '@/utils/server/cookie-sidebar';

export default async function Layout({ children }: PropsWithChildren) {
  const value = await getSidebarToggleServer();
  return (
    <ProtectedTemplate>
      <BaseTemplate sidebarInit={value}>
        {children}
      </BaseTemplate>
    </ProtectedTemplate>
  );
}
