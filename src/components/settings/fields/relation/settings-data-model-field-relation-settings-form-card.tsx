import type { FC } from 'react';
import type { SettingsDataModelFieldSettingsFormCardProps } from '../../objects/settings-data-model-field-settings-form-card';
import { SelectorWrapper } from '@/components/ui/selector';
import SettingsDataModelFieldPreviewCard from '../../objects/settings-data-model-field-preview-card';
import SettingsDataModelPreviewFormCard from '../../objects/settings-data-model-preview-form-card';

const SettingsDataModelFieldRelationSettingsFormCard: FC<SettingsDataModelFieldSettingsFormCardProps> = ({ fieldMetadataItem, objectMetadataItem }) => {
  return (
    <SettingsDataModelPreviewFormCard
      classNamePreview="border-0 p-0"
      preview={(
        <div className="flex items-center gap-5 w-full">
          <SelectorWrapper resetFlex className="space-y-2 flex-1">
            <SettingsDataModelFieldPreviewCard
              fieldMetadataItem={fieldMetadataItem}
              objectMetadataItem={objectMetadataItem}
            />
          </SelectorWrapper>
          <SelectorWrapper resetFlex className="space-y-2 flex-1">
            <SettingsDataModelFieldPreviewCard
              fieldMetadataItem={fieldMetadataItem}
              objectMetadataItem={objectMetadataItem}
            />
          </SelectorWrapper>
        </div>
      )}
    />
  );
};

export default SettingsDataModelFieldRelationSettingsFormCard;
