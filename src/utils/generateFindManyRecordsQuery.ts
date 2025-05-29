import type { ObjectMetadataItem } from '@/types/graphql';
import type { RecordGqlOperationGqlRecordFields } from '@/types/graphql/record/RecordGqlOperationGqlRecordFields';
import { CoreObjectNameSingular } from '@/types/graphql/object-metadata/core-object-name-singular';
import { capitalize } from '@/utils/capitalize';
import { mapObjectMetadataToGraphQLQuery } from '@/utils/mapObjectMetadataToGraphQLQuery';
import gql from 'graphql-tag';

export type QueryCursorDirection = 'before' | 'after';

export const generateFindManyRecordsQuery = ({
  objectMetadataItem,
  objectMetadataItems,
  recordGqlFields,
  computeReferences,
  cursorDirection,
}: {
  objectNameSingular: string;
  objectMetadataItem: ObjectMetadataItem;
  objectMetadataItems: ObjectMetadataItem[];
  recordGqlFields?: RecordGqlOperationGqlRecordFields;
  computeReferences?: boolean;
  cursorDirection?: QueryCursorDirection;
}) => {
  const namePlural = objectMetadataItem ? objectMetadataItem.namePlural : CoreObjectNameSingular.View;
  const nameSingular = objectMetadataItem ? objectMetadataItem.nameSingular : CoreObjectNameSingular.View;
  return gql`
  query FindMany${capitalize(
    namePlural,
  )}($filter: ${capitalize(
    nameSingular,
  )}FilterInput, $orderBy: [${capitalize(
    nameSingular,
  )}OrderByInput], $lastCursor: String, $limit: Int) {
    ${namePlural}(filter: $filter, orderBy: $orderBy, ${
      cursorDirection === 'before'
        ? 'last: $limit, before: $lastCursor'
        : 'first: $limit, after: $lastCursor'
    } ){
      edges {
        node ${mapObjectMetadataToGraphQLQuery({
          objectMetadataItems,
          objectMetadataItem,
          recordGqlFields,
          computeReferences,
        })}
        cursor
      }
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
      totalCount
    }
  }
  `;
};
