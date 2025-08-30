import type { ObjectPermission } from '@/generated/graphql';
import type {
  ObjectMetadataItem,
  ObjectRecord,
  RecordGqlFields,
} from '@/types/graphql';
import type { ApolloCache } from '@apollo/client';
import { gql } from '@apollo/client';
import { capitalize } from '../capitalize';
import { getRecordFromRecordNode } from '../getRecordFromRecordNode';
import { generateDepthOneRecordGqlFields } from '../graphql/generate-depth-one-record-gql-fields';
import { isEmptyObject } from '../is-empty-object';
import { isUndefinedOrNull } from '../isUndefinedOrNull';
import { mapObjectMetadataToGraphQLQuery } from '../mapObjectMetadataToGraphQLQuery';

export type GetRecordFromCacheArgs = {
  cache: ApolloCache<object>;
  recordId: string;
  objectMetadataItems: ObjectMetadataItem[];
  objectMetadataItem: ObjectMetadataItem;
  recordGqlFields?: RecordGqlFields;
  objectPermissionsByObjectMetadataId: Record<string, ObjectPermission>;
};
export const getRecordFromCache = <T extends ObjectRecord = ObjectRecord>({
  objectMetadataItem,
  objectMetadataItems,
  cache,
  recordId,
  recordGqlFields,
  objectPermissionsByObjectMetadataId,
}: GetRecordFromCacheArgs) => {
  if (isUndefinedOrNull(objectMetadataItem)) {
    return null;
  }

  const appliedRecordGqlFields
    = recordGqlFields ?? generateDepthOneRecordGqlFields({ objectMetadataItem });

  const capitalizedObjectName = capitalize(objectMetadataItem.nameSingular);

  const cacheReadFragment = gql`
      fragment ${capitalizedObjectName}Fragment on ${capitalizedObjectName} ${mapObjectMetadataToGraphQLQuery(
        {
          objectMetadataItems,
          objectMetadataItem,
          recordGqlFields: appliedRecordGqlFields,
          objectPermissionsByObjectMetadataId,
        },
      )}
    `;

  const cachedRecordId = cache.identify({
    __typename: capitalize(objectMetadataItem.nameSingular),
    id: recordId,
  });

  const record = cache.readFragment<T & { __typename: string }>({
    id: cachedRecordId,
    fragment: cacheReadFragment,
    returnPartialData: true,
  }) as any;

  if (isUndefinedOrNull(record) || isEmptyObject(record)) {
    return null;
  }

  return getRecordFromRecordNode<T>({
    recordNode: record,
  });
};
