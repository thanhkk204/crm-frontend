import type { ObjectMetadataItemsQuery } from '@/generated-metadata/graphql';
import { getAccessTokenServer } from '@/utils/server/cookie-server';
import { FIND_MANY_OBJECT_METADATA_ITEMS } from '../graphql/object-metadata/queries/find-many-object-metadata-items';
import { apolloServerQuery } from './apollo-server-query';

export const getMetadataObjectItems = async (): Promise<
  ObjectMetadataItemsQuery['objects'] | undefined
> => {
  const token = await getAccessTokenServer();
  const data = await apolloServerQuery<ObjectMetadataItemsQuery | undefined>({
    queryOptions: {
      query: FIND_MANY_OBJECT_METADATA_ITEMS,
    },
    isMetadata: true,
    token,
  });
  return data?.data?.objects;
};
