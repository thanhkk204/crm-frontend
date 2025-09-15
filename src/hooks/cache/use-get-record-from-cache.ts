import type {
  ObjectMetadataItem,
  ObjectRecord,
  RecordGqlFields,
} from '@/types/graphql';
import { useApolloClient } from '@apollo/client';
import { useCallback } from 'react';
import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { getRecordFromCache } from '@/utils/cache/get-record-from-cache';
import { generateDepthOneRecordGqlFields } from '@/utils/generateDepthOneRecordGqlFields';
import { useObjectPermissions } from '../object-record/use-object-permissions';

export const useGetRecordFromCache = ({
  objectNameSingular,
  recordGqlFields,
}: {
  objectNameSingular: string;
  recordGqlFields?: RecordGqlFields;
}) => {
  const { handleFindObjItems, objectItems } = useObjectItemsProvider();
  const objectMetadataItem = handleFindObjItems(
    objectNameSingular,
  ) as ObjectMetadataItem;

  const appliedRecordGqlFields
    = recordGqlFields ?? generateDepthOneRecordGqlFields({ objectMetadataItem });
  const { objectPermissionsByObjectMetadataId } = useObjectPermissions();

  const apolloClient = useApolloClient();

  return useCallback(
    <T extends ObjectRecord = ObjectRecord>(
      recordId: string,
      cache = apolloClient.cache,
    ) => {
      return getRecordFromCache<T>({
        cache,
        recordId,
        objectMetadataItems: objectItems,
        objectMetadataItem,
        recordGqlFields: appliedRecordGqlFields,
        objectPermissionsByObjectMetadataId,
      });
    },
    [
      apolloClient.cache,
      objectItems,
      objectMetadataItem,
      appliedRecordGqlFields,
      objectPermissionsByObjectMetadataId,
    ],
  );
};
