import type { ObjectMetadataItem } from '@/types/graphql';
import type { RecordGqlOperationGqlRecordFields } from '@/types/graphql/record/RecordGqlOperationGqlRecordFields';
import type { QueryCursorDirection } from '@/utils/generateFindManyRecordsQuery';
import { useObjectMetadataItems } from '@/hooks/object-metadata/use-object-metadata-Items';
import { generateFindManyRecordsQuery } from '@/utils/generateFindManyRecordsQuery';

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
  const { objectMetadataItems } = useObjectMetadataItems();

  const objectMetadataItem = objectMetadataItems?.find(
    item => item.namePlural === objectNameSingular,
  ) as ObjectMetadataItem;

  const findManyRecordsQuery = generateFindManyRecordsQuery({
    objectNameSingular,
    objectMetadataItem,
    objectMetadataItems,
    recordGqlFields,
    computeReferences,
    cursorDirection,
  });

  return {
    findManyRecordsQuery,
  };
};
