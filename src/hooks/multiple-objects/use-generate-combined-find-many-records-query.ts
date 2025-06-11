import type { RecordGqlOperationSignature } from '@/types/graphql';
import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { capitalize } from '@/utils/capitalize';
import { generateDepthOneRecordGqlFields } from '@/utils/graphql/generate-depth-one-record-gql-fields';
import { mapObjectMetadataToGraphQLQuery } from '@/utils/mapObjectMetadataToGraphQLQuery';
import { getCombinedFindManyRecordsQueryFilteringPart } from '@/utils/multiple-objects/get-combined-find-many-records-query-filtering-part';
import { gql } from '@apollo/client';
import { isNonEmptyArray, isUndefined } from '@sniptt/guards';

export const useGenerateCombinedFindManyRecordsQuery = ({
  operationSignatures,
}: {
  operationSignatures: RecordGqlOperationSignature[];
}) => {
  const { objectItems: objectMetadataItems } = useObjectItemsProvider();
  if (!isNonEmptyArray(operationSignatures)) {
    return null;
  }

  const filterPerMetadataItemArray = operationSignatures
    .map(
      ({ objectNameSingular }) =>
        `$filter${capitalize(objectNameSingular)}: ${capitalize(
          objectNameSingular,
        )}FilterInput`,
    )
    .join(', ');

  const orderByPerMetadataItemArray = operationSignatures
    .map(
      ({ objectNameSingular }) =>
        `$orderBy${capitalize(objectNameSingular)}: [${capitalize(
          objectNameSingular,
        )}OrderByInput]`,
    )
    .join(', ');

  const cursorFilteringPerMetadataItemArray = operationSignatures
    .map(
      ({ objectNameSingular }) =>
        `$after${capitalize(objectNameSingular)}: String, $before${capitalize(objectNameSingular)}: String, $first${capitalize(objectNameSingular)}: Int, $last${capitalize(objectNameSingular)}: Int`,
    )
    .join(', ');

  const limitPerMetadataItemArray = operationSignatures
    .map(
      ({ objectNameSingular }) =>
        `$limit${capitalize(objectNameSingular)}: Int`,
    )
    .join(', ');

  const queryOperationSignatureWithObjectMetadataItemArray
    = operationSignatures.map((operationSignature) => {
      const objectMetadataItem = objectMetadataItems.find(
        objectMetadataItem =>
          objectMetadataItem.nameSingular
          === operationSignature.objectNameSingular,
      );

      if (isUndefined(objectMetadataItem)) {
        throw new Error(
          `Object metadata item not found for object name singular: ${operationSignature.objectNameSingular}`,
        );
      }

      return { operationSignature, objectMetadataItem };
    });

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
