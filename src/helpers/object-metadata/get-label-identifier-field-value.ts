import type { FieldMetadataItem, ObjectRecord } from '@/types/graphql';
import { FieldMetadataType } from '@/generated/graphql';
import { CoreObjectNameSingular } from '@/types/graphql';
import { isDefined } from '@/utils/isDefined';

export const getLabelIdentifierFieldValue = (
  record: ObjectRecord,
  labelIdentifierFieldMetadataItem: FieldMetadataItem | undefined,
  objectNameSingular: string,
): string => {
  if (
    objectNameSingular === CoreObjectNameSingular.WorkspaceMember
    || labelIdentifierFieldMetadataItem?.type === FieldMetadataType.FULL_NAME
  ) {
    return `${record?.name?.firstName ?? ''} ${record?.name?.lastName ?? ''}`;
  }

  if (isDefined(labelIdentifierFieldMetadataItem?.name)) {
    return record?.[labelIdentifierFieldMetadataItem.name];
  }

  return '';
};
