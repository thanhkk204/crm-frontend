import type { FC } from 'react';
import type { SettingsDataModelFieldSettingsFormCardProps } from '../../objects/settings-data-model-field-settings-form-card';
import { useCurrencySettingsFormInitialValues } from '@/hooks/default-settings/use-currency-settings-form-initial-values';
import SettingsDataModelFieldPreviewCard from '../../objects/settings-data-model-field-preview-card';
import SettingsDataModelPreviewFormCard from '../../objects/settings-data-model-preview-form-card';
import { SettingsDataModelFieldCurrencyForm } from './settings-data-model-field-currency-form';

const SettingsDataModelFieldCurrencySettingsFormCard: FC<SettingsDataModelFieldSettingsFormCardProps> = ({ fieldMetadataItem, objectMetadataItem }) => {
  const { initialDefaultValue } = useCurrencySettingsFormInitialValues({
    fieldMetadataItem,
  });

  return (
    <SettingsDataModelPreviewFormCard
      preview={(
        <SettingsDataModelFieldPreviewCard
          fieldMetadataItem={{ ...(fieldMetadataItem ?? {}) as any, defaultValue: initialDefaultValue }}
          objectMetadataItem={objectMetadataItem}
        />
      )}
      form={<SettingsDataModelFieldCurrencyForm />}
    />
  );
};

export default SettingsDataModelFieldCurrencySettingsFormCard;
