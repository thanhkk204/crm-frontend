import type { FieldMetadataItem, ObjectMetadataItem } from '@/types/graphql';
import type { FC } from 'react';
import { FieldMetadataType } from '@/generated/graphql';
import SettingsDataModelFieldBooleanSettingsFormCard from '../fields/boolean/settings-data-model-field-boolean-settings-form-card';
import SettingsDataModelFieldPreviewCard from './settings-data-model-field-preview-card';
import SettingsDataModelPreviewFormCard from './settings-data-model-preview-form-card';

export type SettingsDataModelFieldSettingsFormCardProps = {
  fieldMetadataItem?: Pick<
    FieldMetadataItem,
    'icon' | 'label' | 'type' | 'isCustom' | 'settings'
  > &
  Partial<Omit<FieldMetadataItem, 'icon' | 'label' | 'type'>>;

  objectMetadataItem?: ObjectMetadataItem;
};

const SettingsDataModelFieldSettingsFormCard: FC<SettingsDataModelFieldSettingsFormCardProps> = ({ fieldMetadataItem, objectMetadataItem }) => {
  if (fieldMetadataItem?.type === FieldMetadataType.BOOLEAN) {
    return (
      <SettingsDataModelFieldBooleanSettingsFormCard
        fieldMetadataItem={fieldMetadataItem}
        objectMetadataItem={objectMetadataItem}
      />
    );
  }

  return (
    <SettingsDataModelPreviewFormCard
      preview={<SettingsDataModelFieldPreviewCard fieldMetadataItem={fieldMetadataItem} />}
      form={<div>Hello</div>}
    />
  );
};

export default SettingsDataModelFieldSettingsFormCard;
