import type { ObjectMetadataItem } from '@/types/graphql';
import type { RecordGqlOperationGqlRecordFields } from '@/types/graphql/record/RecordGqlOperationGqlRecordFields';
import type { QueryCursorDirection } from '@/utils/generateFindManyRecordsQuery';
import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { generateFindManyRecordsQuery } from '@/utils/generateFindManyRecordsQuery';
import { useObjectPermissions } from './use-object-permissions';

export const useFindManyRecordsQuery = ({
  objectNameSingular,
  recordGqlFields,
  computeReferences,
  cursorDirection = 'after',
}: {
  objectNameSingular: string;
  recordGqlFields?: RecordGqlOperationGqlRecordFields;
  computeReferences?: boolean;
  cursorDirection?: QueryCursorDirection;
}) => {
  const { objectItems, handleFindObjItems } = useObjectItemsProvider();

  const { objectPermissionsByObjectMetadataId } = useObjectPermissions();

  const findManyRecordsQuery = generateFindManyRecordsQuery({
    objectMetadataItem: handleFindObjItems(
      objectNameSingular,
    ) as ObjectMetadataItem,
    objectMetadataItems: objectItems,
    recordGqlFields,
    computeReferences,
    cursorDirection,
    objectPermissionsByObjectMetadataId,
  });

  return {
    findManyRecordsQuery,
  };
};
