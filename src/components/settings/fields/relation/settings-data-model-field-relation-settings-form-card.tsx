import type { FC } from 'react';
import type { SettingsDataModelFieldSettingsFormCardProps } from '../../objects/settings-data-model-field-settings-form-card';
import { SelectorWrapper } from '@/components/ui/selector';
import { RELATION_TYPES } from '@/constants/relation-types';
import { RelationType } from '@/generated/graphql';
import { useFilteredObjectMetadataItems } from '@/hooks/object-metadata/use-filtered-object-metadata-items';
import { cn } from '@/utils/cn';
import Image from 'next/image';
import SettingsDataModelFieldPreviewCard from '../../objects/settings-data-model-field-preview-card';
import SettingsDataModelPreviewFormCard from '../../objects/settings-data-model-preview-form-card';
import { SettingsDataModelFieldRelationForm } from './settings-data-model-field-relation-form';

const SettingsDataModelFieldRelationSettingsFormCard: FC<
  SettingsDataModelFieldSettingsFormCardProps
> = ({ fieldMetadataItem, objectMetadataItem, onFormChange }) => {
  const { findObjectMetadataItemById } = useFilteredObjectMetadataItems();
  const currentObjectMetadata = findObjectMetadataItemById(
    fieldMetadataItem?.relation?.targetObjectMetadata?.id,
  );
  const currentField = currentObjectMetadata?.fields?.find(
    item => item?.id === fieldMetadataItem?.relation?.targetFieldMetadata?.id,
  );
  const type = fieldMetadataItem?.relation?.type ?? RelationType.ONE_TO_MANY;
  const currentRelationTypes = RELATION_TYPES?.[type];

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
          <Image
            src={currentRelationTypes?.imageSrc ?? ''}
            alt={currentRelationTypes?.label ?? ''}
            width={60}
            height={350}
            className={cn(
              'h-auto',
              currentRelationTypes?.isImageFlipped && '-scale-x-[1]',
            )}
          />
          <SelectorWrapper resetFlex className="space-y-2 flex-1">
            <SettingsDataModelFieldPreviewCard
              fieldMetadataItem={currentField}
              objectMetadataItem={currentObjectMetadata}
            />
          </SelectorWrapper>
        </div>
      )}
      form={(
        <SettingsDataModelFieldRelationForm
          objectMetadataItem={objectMetadataItem}
          fieldMetadataItem={fieldMetadataItem}
          onFormChange={onFormChange}
        />
      )}
    />
  );
};

export default SettingsDataModelFieldRelationSettingsFormCard;
