import type { FieldMetadataItem, ObjectMetadataItem } from '@/types/graphql';
import { FieldMetadataType } from '@/generated/graphql';
import { CoreObjectNameSingular } from '@/types/graphql';
import { getAddressFieldPreviewValue } from '@/utils/fields/preview/get-address-field-preview-value';
import { getCurrencyFieldPreviewValue } from '@/utils/fields/preview/get-currency-field-preview-value';
import { getFieldPreviewValue } from '@/utils/fields/preview/get-field-preview-value';
import { getMultiSelectFieldPreviewValue } from '@/utils/fields/preview/get-multi-select-field-preview-value';
import { getPhonesFieldPreviewValue } from '@/utils/fields/preview/get-phones-field-preview-value';
import { getSelectFieldPreviewValue } from '@/utils/fields/preview/get-select-field-preview-value';
import { useRelationFieldPreviewValue } from './use-relation-field-preview-value';

type UseFieldPreviewParams = {
  fieldMetadataItem: Pick<
    FieldMetadataItem,
    'type' | 'options' | 'defaultValue'
  >;
  relationObjectMetadataItem?: ObjectMetadataItem;
  skip?: boolean;
};

export const useFieldPreviewValue = ({
  fieldMetadataItem,
  relationObjectMetadataItem,
  skip,
}: UseFieldPreviewParams) => {
  const relationFieldPreviewValue = useRelationFieldPreviewValue({
    relationObjectMetadataItem: relationObjectMetadataItem ?? {
      fields: [],
      labelSingular: '',
      labelIdentifierFieldMetadataId: '20202020-1000-4629-87e5-9a1fae1cc2fd',
      nameSingular: CoreObjectNameSingular.Company,
    },
    skip:
      skip
      || fieldMetadataItem.type !== FieldMetadataType.RELATION
      || !relationObjectMetadataItem,
  });

  if (skip === true) {
    return null;
  }

  switch (fieldMetadataItem.type) {
    case FieldMetadataType.CURRENCY:
      return getCurrencyFieldPreviewValue({ fieldMetadataItem });
    case FieldMetadataType.RELATION:
      return relationFieldPreviewValue;
    case FieldMetadataType.SELECT:
      return getSelectFieldPreviewValue({ fieldMetadataItem });
    case FieldMetadataType.MULTI_SELECT:
      return getMultiSelectFieldPreviewValue({ fieldMetadataItem });
    case FieldMetadataType.ADDRESS:
      return getAddressFieldPreviewValue({ fieldMetadataItem });
    case FieldMetadataType.PHONES:
      return getPhonesFieldPreviewValue({ fieldMetadataItem });
    default:
      return getFieldPreviewValue({
        fieldMetadataItem,
      });
  }
};
