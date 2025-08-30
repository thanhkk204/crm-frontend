import type { FC } from 'react';
import type { SettingsDataModelFieldSettingsFormCardProps } from '../../objects/settings-data-model-field-settings-form-card';
import { useFormFieldsProvider } from '@/contexts/form-fields-provider';
import SettingsDataModelFieldPreviewCard from '../../objects/settings-data-model-field-preview-card';
import SettingsDataModelPreviewFormCard from '../../objects/settings-data-model-preview-form-card';
import { SettingsDataModelFieldNumberForm } from './settings-data-model-field-number-form';

const SettingsDataModelFieldNumberSettingsFormCard: FC<
  SettingsDataModelFieldSettingsFormCardProps
> = ({ objectMetadataItem }) => {
  const { fieldMetadataItem } = useFormFieldsProvider();
  return (
    <SettingsDataModelPreviewFormCard
      preview={(
        <SettingsDataModelFieldPreviewCard
          fieldMetadataItem={fieldMetadataItem}
          objectMetadataItem={objectMetadataItem}
        />
      )}
      form={<SettingsDataModelFieldNumberForm />}
    />
  );
};

export default SettingsDataModelFieldNumberSettingsFormCard;
