import type { FC } from 'react';
import type { SettingsDataModelFieldSettingsFormCardProps } from '../../objects/settings-data-model-field-settings-form-card';
import { SelectorWrapper } from '@/components/ui/selector';
import { imagePath } from '@/configs/image-path';
import Image from 'next/image';
import SettingsDataModelFieldPreviewCard from '../../objects/settings-data-model-field-preview-card';
import SettingsDataModelPreviewFormCard from '../../objects/settings-data-model-preview-form-card';
import { SettingsDataModelFieldRelationForm } from './settings-data-model-field-relation-form';

const SettingsDataModelFieldRelationSettingsFormCard: FC<SettingsDataModelFieldSettingsFormCardProps> = ({ fieldMetadataItem, objectMetadataItem }) => {
  return (
    <SettingsDataModelPreviewFormCard
      classNamePreview="border-0 p-0"
      preview={(
        <div className="flex items-center gap-2 w-full">
          <SelectorWrapper resetFlex className="space-y-2 flex-1">
            <SettingsDataModelFieldPreviewCard
              fieldMetadataItem={fieldMetadataItem}
              objectMetadataItem={objectMetadataItem}
            />
          </SelectorWrapper>
          <Image src={imagePath.oneToMany} alt="oneToMany" width={60} height={350} className="h-auto" />
          <SelectorWrapper resetFlex className="space-y-2 flex-1">
            <SettingsDataModelFieldPreviewCard
              fieldMetadataItem={fieldMetadataItem}
              objectMetadataItem={objectMetadataItem}
            />
          </SelectorWrapper>
        </div>
      )}

      form={<SettingsDataModelFieldRelationForm />}
    />
  );
};

export default SettingsDataModelFieldRelationSettingsFormCard;
