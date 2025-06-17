import type { FieldMetadataItem } from '@/types/graphql';
import type { FieldSelectValue } from '@/types/record-fields/FieldMetadata';
import { FieldMetadataType } from '@/generated/graphql';
import { isDefined } from '@/utils/isDefined';
import { stripSimpleQuotesFromString } from '@/utils/string/stripSimpleQuotesFromString';
import { selectFieldDefaultValueSchema } from '@/validations/select-field-default-value-schema';
import { isNonEmptyString } from '@sniptt/guards';

export const getSelectFieldPreviewValue = ({
  fieldMetadataItem,
}: {
  fieldMetadataItem: Pick<
    FieldMetadataItem,
    'defaultValue' | 'options' | 'type'
  >;
}): FieldSelectValue => {
  if (
    fieldMetadataItem.type !== FieldMetadataType.SELECT
    || !fieldMetadataItem.options?.length
  ) {
    return null;
  }

  const firstOptionValue = fieldMetadataItem?.options?.[0]?.value;

  return selectFieldDefaultValueSchema(fieldMetadataItem?.options ?? [])
    .refine(isDefined)
    .transform((value: any) => stripSimpleQuotesFromString(value ?? ''))
    .refine(isNonEmptyString)
    .catch(firstOptionValue)
    .parse(fieldMetadataItem.defaultValue);
};
