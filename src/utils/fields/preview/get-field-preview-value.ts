import type { FieldMetadataItem } from '@/types/graphql';
import { isDefined } from '@/utils/isDefined';
import { isFieldValueEmpty } from '@/utils/record/is-field-value-empty';
import { generateDefaultFieldValue } from '../generate-default-field-value';
import { getSettingsFieldTypeConfig } from './get-settings-field-type-config';
import { isFieldTypeSupportedInSettings } from './is-field-type-supported-in-settings';

type getFieldPreviewValueArgs = {
  fieldMetadataItem: Pick<FieldMetadataItem, 'type' | 'defaultValue'>;
};
export const getFieldPreviewValue = ({
  fieldMetadataItem,
}: getFieldPreviewValueArgs) => {
  if (!isFieldTypeSupportedInSettings(fieldMetadataItem.type)) {
    return null;
  }

  if (
    !isFieldValueEmpty({
      fieldDefinition: { type: fieldMetadataItem.type },
      fieldValue: fieldMetadataItem.defaultValue,
    })
  ) {
    return generateDefaultFieldValue({
      fieldMetadataItem,
    });
  }

  const fieldTypeConfig = getSettingsFieldTypeConfig(fieldMetadataItem.type);

  if (
    isDefined(fieldTypeConfig)
    && 'exampleValue' in fieldTypeConfig
    && isDefined(fieldTypeConfig.exampleValue)
  ) {
    return fieldTypeConfig.exampleValue;
  }

  return null;
};
