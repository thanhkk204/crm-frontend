import type { RecordGqlOperationSignature } from '@/types/graphql';
import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { capitalize } from '@/utils/capitalize';
import { getObjectPermissionsForObject } from '@/utils/get-object-permissions-for-object';
import { generateDepthOneRecordGqlFields } from '@/utils/graphql/generate-depth-one-record-gql-fields';
import { mapObjectMetadataToGraphQLQuery } from '@/utils/mapObjectMetadataToGraphQLQuery';
import { getCombinedFindManyRecordsQueryFilteringPart } from '@/utils/multiple-objects/get-combined-find-many-records-query-filtering-part';
import { gql } from '@apollo/client';
import { isNonEmptyArray, isUndefined } from '@sniptt/guards';
import { useObjectPermissions } from '../object-record/use-object-permissions';

export const useGenerateCombinedFindManyRecordsQuery = ({
  operationSignatures,
}: {
  operationSignatures: RecordGqlOperationSignature[];
}) => {
  const { objectItems: objectMetadataItems, handleFindObjItems }
    = useObjectItemsProvider();
  const { objectPermissionsByObjectMetadataId } = useObjectPermissions();

  if (!isNonEmptyArray(operationSignatures)) {
    return null;
  }

  const queryOperationSignatureWithObjectMetadataItemArray = operationSignatures
    .map((operationSignature) => {
      const objectMetadataItem = handleFindObjItems(
        operationSignature.objectNameSingular,
      );

      if (isUndefined(objectMetadataItem)) {
        throw new Error(
          `Object metadata item not found for object name singular: ${operationSignature.objectNameSingular}`,
        );
      }

      return { operationSignature, objectMetadataItem };
    })
    .filter(
      ({ objectMetadataItem }) =>
        getObjectPermissionsForObject(
          objectPermissionsByObjectMetadataId,
          objectMetadataItem.id,
        )?.canReadObjectRecords,
    );

  const filterPerMetadataItemArray
    = queryOperationSignatureWithObjectMetadataItemArray
      .map(
        ({ objectMetadataItem }) =>
          `$filter${capitalize(objectMetadataItem.nameSingular)}: ${capitalize(
            objectMetadataItem.nameSingular,
          )}FilterInput`,
      )
      .join(', ');

  const orderByPerMetadataItemArray
    = queryOperationSignatureWithObjectMetadataItemArray
      .map(
        ({ objectMetadataItem }) =>
          `$orderBy${capitalize(objectMetadataItem.nameSingular)}: [${capitalize(
            objectMetadataItem.nameSingular,
          )}OrderByInput]`,
      )
      .join(', ');

  const cursorFilteringPerMetadataItemArray
    = queryOperationSignatureWithObjectMetadataItemArray
      .map(
        ({ objectMetadataItem }) =>
          `$after${capitalize(objectMetadataItem.nameSingular)}: String, $before${capitalize(objectMetadataItem.nameSingular)}: String, $first${capitalize(objectMetadataItem.nameSingular)}: Int, $last${capitalize(objectMetadataItem.nameSingular)}: Int`,
      )
      .join(', ');

  const limitPerMetadataItemArray
    = queryOperationSignatureWithObjectMetadataItemArray
      .map(
        ({ objectMetadataItem }) =>
          `$limit${capitalize(objectMetadataItem.nameSingular)}: Int`,
      )
      .join(', ');

  return gql`
    query CombinedFindManyRecords(
      ${filterPerMetadataItemArray}, 
      ${orderByPerMetadataItemArray}, 
      ${cursorFilteringPerMetadataItemArray}, 
      ${limitPerMetadataItemArray}
    ) {
      ${queryOperationSignatureWithObjectMetadataItemArray
        .map(
          ({ objectMetadataItem, operationSignature }) =>
            `${getCombinedFindManyRecordsQueryFilteringPart(
              objectMetadataItem,
            )} {
          edges {
            node ${mapObjectMetadataToGraphQLQuery({
              objectMetadataItems,
              objectMetadataItem,
              recordGqlFields:
                operationSignature.fields
                ?? generateDepthOneRecordGqlFields({
                  objectMetadataItem,
                }),
              objectPermissionsByObjectMetadataId,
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
        }`,
        )
        .join('\n')}
    }
  `;
};
