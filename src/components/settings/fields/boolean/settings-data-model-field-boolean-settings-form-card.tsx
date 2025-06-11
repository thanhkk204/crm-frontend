import type { FC } from 'react';
import type { SettingsDataModelFieldSettingsFormCardProps } from '../../objects/settings-data-model-field-settings-form-card';
import SettingsDataModelFieldPreviewCard from '../../objects/settings-data-model-field-preview-card';
import SettingsDataModelPreviewFormCard from '../../objects/settings-data-model-preview-form-card';

const SettingsDataModelFieldBooleanSettingsFormCard: FC<SettingsDataModelFieldSettingsFormCardProps> = ({ fieldMetadataItem, objectMetadataItem }) => {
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

export default SettingsDataModelFieldBooleanSettingsFormCard;
