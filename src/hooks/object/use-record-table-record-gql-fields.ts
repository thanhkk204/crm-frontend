import type { ObjectMetadataItem } from '@/types/graphql';
import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { CoreObjectNameSingular } from '@/types/graphql';
import { generateDepthOneRecordGqlFields } from '@/utils/generateDepthOneRecordGqlFields';
import { generateDepthOneWithoutRelationsRecordGqlFields } from '@/utils/graphql/generate-depth-one-without-relations-record-gql-fields';
import { useViewFieldMetadata } from '../views/use-view-field-metadata';

export const useRecordTableRecordGqlFields = ({
  objectMetadataItem,
}: {
  objectMetadataItem: ObjectMetadataItem;
}) => {
  const { handleFindObjItems } = useObjectItemsProvider();
  const noteTargetObjectMetadataItem = handleFindObjItems(
    CoreObjectNameSingular.NoteTarget,
  ) as ObjectMetadataItem;
  const taskTargetObjectMetadataItem = handleFindObjItems(
    CoreObjectNameSingular.TaskTarget,
  ) as ObjectMetadataItem;
  const { visibleFields } = useViewFieldMetadata(objectMetadataItem);

  const allDepthOneWithoutRelationsRecordGqlFields
    = generateDepthOneWithoutRelationsRecordGqlFields({
      objectMetadataItem,
    });

  const recordGqlFields: Record<string, any> = {
    ...allDepthOneWithoutRelationsRecordGqlFields,
    ...Object.fromEntries(visibleFields.map(column => [column.name, true])),
    noteTargets: generateDepthOneRecordGqlFields({
      objectMetadataItem: noteTargetObjectMetadataItem,
    }),
    taskTargets: generateDepthOneRecordGqlFields({
      objectMetadataItem: taskTargetObjectMetadataItem,
    }),
  };

  return recordGqlFields;
};
