import type {
  ObjectMetadataItem,
  RecordGqlOperationGqlRecordFields,
} from '@/types/graphql';
import gql from 'graphql-tag';
import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { capitalize } from '@/utils/capitalize';
import { mapObjectMetadataToGraphQLQuery } from '@/utils/mapObjectMetadataToGraphQLQuery';
import { useObjectPermissions } from './use-object-permissions';

export const useFindOneRecordQuery = ({
  objectNameSingular,
  recordGqlFields,
  withSoftDeleted = false,
}: {
  objectNameSingular: string;
  recordGqlFields?: RecordGqlOperationGqlRecordFields;
  withSoftDeleted?: boolean;
}) => {
  const { objectItems, handleFindObjItems } = useObjectItemsProvider();
  const { objectPermissionsByObjectMetadataId } = useObjectPermissions();
  const objectMetadataItem = handleFindObjItems(
    objectNameSingular,
  ) as ObjectMetadataItem;

  const findOneRecordQuery = gql`
      query FindOne${capitalize(
        objectMetadataItem.nameSingular,
      )}($objectRecordId: UUID) {
        ${objectMetadataItem.nameSingular}(filter: {
        ${
          withSoftDeleted
            ? `
          or: [
            { deletedAt: { is: NULL } },
            { deletedAt: { is: NOT_NULL } }
          ],
        `
            : ''
        }
          id: {
            eq: $objectRecordId
          }
        })${mapObjectMetadataToGraphQLQuery({
          objectMetadataItems: objectItems,
          objectMetadataItem,
          recordGqlFields,
          objectPermissionsByObjectMetadataId,
        })}
      },
  `;

  return {
    findOneRecordQuery,
  };
};
