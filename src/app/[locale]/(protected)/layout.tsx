import type { PropsWithChildren } from 'react';
import { AuthProvider } from '@/contexts/auth-provider';
import ObjectItemsProvider from '@/contexts/object-items-provider';
import { getCurrentUser } from '@/services/server/get-current-user';
import { getMetadataObjectItems } from '@/services/server/get-metadata-object-items';
import { BaseTemplate } from '@/templates/base-template';
import { getSidebarToggleServer } from '@/utils/server/cookie-sidebar';

export default async function Layout({ children }: PropsWithChildren) {
  const current = await getCurrentUser();
  const objectItems = await getMetadataObjectItems();
  const value = await getSidebarToggleServer();

  return (
    <AuthProvider user={current}>
      <ObjectItemsProvider objectItems={objectItems?.edges ?? []}>
        <BaseTemplate sidebarInit={value}>
          {children}
        </BaseTemplate>
      </ObjectItemsProvider>
    </AuthProvider>

  );
}
