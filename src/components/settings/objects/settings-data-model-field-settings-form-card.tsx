import type { FieldMetadataItem, ObjectMetadataItem } from '@/types/graphql';
import type { FC } from 'react';
import { FieldMetadataType } from '@/generated/graphql';
import { isFieldAddress } from '@/utils/fields/guards/is-field-address';
import { isFieldBoolean } from '@/utils/fields/guards/is-field-boolean';
import { isFieldCurrency } from '@/utils/fields/guards/is-field-currency';
import { isFieldDate } from '@/utils/fields/guards/is-field-date';
import { isFieldDateTime } from '@/utils/fields/guards/is-field-date-time';
import { isFieldMultiSelect } from '@/utils/fields/guards/is-field-multi-select';
import { isFieldNumber } from '@/utils/fields/guards/is-field-number';
import { isFieldPhones } from '@/utils/fields/guards/is-field-phones';
import { isFieldRelation } from '@/utils/fields/guards/is-field-relation';
import { isFieldSelect } from '@/utils/fields/guards/is-field-select';
import { isFieldText } from '@/utils/fields/guards/is-field-text';
import SettingsDataModelFieldAddressSettingsFormCard from '../fields/address/settings-data-model-field-address-settings-form-card';
import SettingsDataModelFieldBooleanSettingsFormCard from '../fields/boolean/settings-data-model-field-boolean-settings-form-card';
import SettingsDataModelFieldCurrencySettingsFormCard from '../fields/currency/settings-data-model-field-currency-settings-form-card';
import SettingsDataModelFieldDateSettingsFormCard from '../fields/date/settings-data-model-field-date-settings-form-card';
import SettingsDataModelFieldNumberSettingsFormCard from '../fields/number/settings-data-model-field-number-settings-form-card';
import SettingsDataModelFieldPhonesSettingsFormCard from '../fields/phones/settings-data-model-field-phones-settings-form-card';
import SettingsDataModelFieldRelationSettingsFormCard from '../fields/relation/settings-data-model-field-relation-settings-form-card';
import SettingsDataModelFieldSelectSettingsFormCard from '../fields/select/settings-data-model-field-select-settings-form-card';
import SettingsDataModelFieldTextSettingsFormCard from '../fields/text/settings-data-model-field-text-settings-form-card';
import SettingsDataModelFieldPreviewCard from './settings-data-model-field-preview-card';
import SettingsDataModelPreviewFormCard from './settings-data-model-preview-form-card';

export type SettingsDataModelFieldSettingsFormCardProps = {
  fieldMetadataItem?: Pick<
    FieldMetadataItem,
    'icon' | 'label' | 'type' | 'isCustom' | 'settings'
  > &
  Partial<Omit<FieldMetadataItem, 'icon' | 'label' | 'type'>>;

  objectMetadataItem?: ObjectMetadataItem;
  onFormChange?: (values: any) => void;
};

const previewableTypes = [
  FieldMetadataType.ARRAY,
  FieldMetadataType.ADDRESS,
  FieldMetadataType.BOOLEAN,
  FieldMetadataType.CURRENCY,
  FieldMetadataType.DATE,
  FieldMetadataType.DATE_TIME,
  FieldMetadataType.EMAILS,
  FieldMetadataType.FULL_NAME,
  FieldMetadataType.LINKS,
  FieldMetadataType.MULTI_SELECT,
  FieldMetadataType.NUMBER,
  FieldMetadataType.PHONES,
  FieldMetadataType.RATING,
  FieldMetadataType.RAW_JSON,
  FieldMetadataType.RELATION,
  FieldMetadataType.SELECT,
  FieldMetadataType.TEXT,
];

const SettingsDataModelFieldSettingsFormCard: FC<SettingsDataModelFieldSettingsFormCardProps> = ({ fieldMetadataItem, objectMetadataItem }) => {
  const type = fieldMetadataItem?.type as FieldMetadataType;

  if (!previewableTypes.includes(type)) {
    return null;
  }

  if (isFieldBoolean({ type })) {
    return (
      <SettingsDataModelFieldBooleanSettingsFormCard
        fieldMetadataItem={fieldMetadataItem}
        objectMetadataItem={objectMetadataItem}
      />
    );
  }

  if (isFieldCurrency({ type })) {
    return (
      <SettingsDataModelFieldCurrencySettingsFormCard
        fieldMetadataItem={fieldMetadataItem}
        objectMetadataItem={objectMetadataItem}
      />
    );
  }

  if (
    isFieldDate({ type }) || isFieldDateTime({ type })
  ) {
    return (
      <SettingsDataModelFieldDateSettingsFormCard
        fieldMetadataItem={fieldMetadataItem}
        objectMetadataItem={objectMetadataItem}
      />
    );
  }

  if (isFieldRelation({ type })) {
    return (
      <SettingsDataModelFieldRelationSettingsFormCard
        fieldMetadataItem={fieldMetadataItem}
        objectMetadataItem={objectMetadataItem}
      />
    );
  }

  if (isFieldNumber({ type })) {
    return (
      <SettingsDataModelFieldNumberSettingsFormCard
        fieldMetadataItem={fieldMetadataItem}
        objectMetadataItem={objectMetadataItem}
      />
    );
  }

  if (isFieldText({ type })) {
    return (
      <SettingsDataModelFieldTextSettingsFormCard
        fieldMetadataItem={fieldMetadataItem}
        objectMetadataItem={objectMetadataItem}
      />
    );
  }

  if (isFieldAddress({ type })) {
    return (
      <SettingsDataModelFieldAddressSettingsFormCard
        fieldMetadataItem={fieldMetadataItem}
        objectMetadataItem={objectMetadataItem}
      />
    );
  }

  if (isFieldPhones({ type })) {
    return (
      <SettingsDataModelFieldPhonesSettingsFormCard
        fieldMetadataItem={fieldMetadataItem}
        objectMetadataItem={objectMetadataItem}
      />
    );
  }

  if (
    isFieldSelect({ type }) || isFieldMultiSelect({ type })
  ) {
    return (
      <SettingsDataModelFieldSelectSettingsFormCard
        fieldMetadataItem={fieldMetadataItem}
        objectMetadataItem={objectMetadataItem}
      />
    );
  }

  return (
    <SettingsDataModelPreviewFormCard
      preview={(
        <SettingsDataModelFieldPreviewCard
          fieldMetadataItem={fieldMetadataItem}
          objectMetadataItem={objectMetadataItem}
        />
      )}
    />
  );
};

export default SettingsDataModelFieldSettingsFormCard;
