import type { ObjectMetadataItem, ObjectRecord } from '@/types/graphql';
import { FieldMetadataType } from '@/generated/graphql';
import { getLabelIdentifierFieldMetadataItem } from '@/helpers/object-metadata/get-label-identifier-field-metadata-item';
import { useFindManyRecords } from '@/hooks/object-record/use-find-many-records';
import { getFieldPreviewValue } from '@/utils/fields/preview/get-field-preview-value';
import { isDefined } from '@/utils/isDefined';
import { isFieldValueEmpty } from '@/utils/record/is-field-value-empty';
import { pascalCase } from '@/utils/string/pascalCase';

type UsePreviewRecordParams = {
  objectMetadataItem: Pick<
    ObjectMetadataItem,
    | 'fields'
    | 'labelIdentifierFieldMetadataId'
    | 'labelSingular'
    | 'nameSingular'
  >;
  skip?: boolean;
};

export const usePreviewRecord = ({
  objectMetadataItem,
  skip: skipFromProps,
}: UsePreviewRecordParams): ObjectRecord | null => {
  const nameSingular = objectMetadataItem?.nameSingular;
  const labelIdentifierFieldMetadataItem
    = getLabelIdentifierFieldMetadataItem(objectMetadataItem);
  const skip = skipFromProps || !labelIdentifierFieldMetadataItem;

  const { data } = useFindManyRecords({
    objectNameSingular: nameSingular,
    limit: 1,
    skip,
  });
  const currentData = Object?.values(data ?? {})?.[0];

  if (skip) {
    return null;
  }

  const [firstRecord] = currentData?.edges ?? [];
  const currentFirstRecord = firstRecord?.node;

  if (
    isDefined(currentFirstRecord)
    && !isFieldValueEmpty({
      fieldDefinition: { type: labelIdentifierFieldMetadataItem.type },
      fieldValue: currentFirstRecord?.[labelIdentifierFieldMetadataItem.name],
    })
  ) {
    return currentFirstRecord;
  }

  const fieldPreviewValue
    = labelIdentifierFieldMetadataItem.type === FieldMetadataType.TEXT
      ? objectMetadataItem.labelSingular
      : getFieldPreviewValue({
          fieldMetadataItem: labelIdentifierFieldMetadataItem,
        });

  const placeholderRecord = {
    __typename: pascalCase(objectMetadataItem.nameSingular),
    id: '',
    [labelIdentifierFieldMetadataItem.name]: fieldPreviewValue,
  };

  // If no record was found, or if the label identifier field value is empty, display a placeholder record
  return placeholderRecord;
};
