import type { PropsWithChildren } from 'react';
import { AuthProvider } from '@/contexts/auth-provider';
import FavoriteProvider from '@/contexts/favorite-provider';
import ObjectItemsProvider from '@/contexts/object-items-provider';
import ViewsProvider from '@/contexts/views-provider';
import { getCurrentUser } from '@/services/server/get-current-user';
import { getMetadataObjectItems } from '@/services/server/get-metadata-object-items';
import { mapPaginatedObjectMetadataItemsToObjectMetadataItems } from '@/utils/graphql/map-paginated-object-metadata-items-to-object-metadata-items';
import { getLocale, setRequestLocale } from 'next-intl/server';

const ProtectedTemplate = async ({ children }: PropsWithChildren) => {
  const current = await getCurrentUser();
  const objectItems = await getMetadataObjectItems();
  const locale = await getLocale();
  setRequestLocale(current?.workspaceMember?.locale ?? locale);

  return (
    <AuthProvider user={current}>
      <ObjectItemsProvider objectItems={mapPaginatedObjectMetadataItemsToObjectMetadataItems(objectItems?.edges)}>
        <FavoriteProvider>
          <ViewsProvider>
            {children}
          </ViewsProvider>
        </FavoriteProvider>
      </ObjectItemsProvider>
    </AuthProvider>
  );
};

export default ProtectedTemplate;
