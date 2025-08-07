import type { IFieldDisplay } from '@/types/fields';
import type { ObjectRecord } from '@/types/graphql';
import { FIELD_EDIT_BUTTON_WIDTH } from '@/constants/field-edit-button-width';
import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { generateDefaultRecordChipData } from '@/utils/fields/generate-default-record-chip-data';
import { getRecordChipGenerators } from '@/utils/fields/get-record-chip-generators';
import { isDefined } from '@/utils/isDefined';
import { isNonEmptyString } from '@sniptt/guards';
import { useMemo } from 'react';

export const useRelationToOneFieldDisplay = ({ fieldDefinition }: IFieldDisplay) => {
  const maxWidth = undefined;
  const { objectItems } = useObjectItemsProvider();

  const { chipGeneratorPerObjectPerField } = useMemo(() => {
    return getRecordChipGenerators(objectItems);
  }, [objectItems]);

  if (!isDefined(chipGeneratorPerObjectPerField)) {
    throw new Error('Chip generator per object per field is not defined');
  }

  const button = (fieldDefinition as any)?.editButtonIcon;
  const fieldValue = fieldDefinition?.defaultValue;
  const fieldName = fieldDefinition?.metadata?.fieldName ?? '';
  const objectNameSingular = fieldDefinition?.metadata?.relationObjectMetadataNameSingular ?? '';
  const objectMetadataNameSingular = fieldDefinition?.metadata?.objectMetadataNameSingular;

  const maxWidthForField
    = isDefined(button) && maxWidth
      ? maxWidth - FIELD_EDIT_BUTTON_WIDTH
      : maxWidth;
  if (
    !isDefined(objectMetadataNameSingular)
    || !isNonEmptyString(objectMetadataNameSingular)
  ) {
    throw new Error('Object metadata name singular is not a non-empty string');
  }

  const fieldChipGenerator
    = chipGeneratorPerObjectPerField[
      objectMetadataNameSingular
    ]?.[fieldName];
  const generateRecordChipData = isDefined(fieldChipGenerator)
    ? fieldChipGenerator
    : (record: ObjectRecord) =>
        generateDefaultRecordChipData({
          record,
          objectNameSingular,
        });

  return {
    fieldDefinition,
    fieldValue,
    maxWidth: maxWidthForField,
    generateRecordChipData,
  };
};
