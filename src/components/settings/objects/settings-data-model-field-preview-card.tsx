import type { FC, PropsWithChildren } from 'react';
import type { SettingsDataModelFieldSettingsFormCardProps } from './settings-data-model-field-settings-form-card';
import type { ObjectMetadataItem } from '@/types/graphql';
import IconMapping from '@/components/ui/icon-mapping';
import { SelectorWithIcon, SelectorWrapper } from '@/components/ui/selector';
import FieldObjectSettingProvider from '@/contexts/field-object-setting-provider';
import { isLabelIdentifierField } from '@/helpers/object-metadata/is-label-identifier-field';
import { useFieldPreviewValue } from '@/hooks/fields/use-field-preview-value';
import SettingsDataModelFieldPreviewForm from './settings-data-model-field-preview';
import StatusObject from './status-object';

type SettingsDataModelFieldPreviewCardProps = Pick<
  SettingsDataModelFieldSettingsFormCardProps,
  'fieldMetadataItem' | 'objectMetadataItem'
> & {
  relationObjectMetadataItem?: ObjectMetadataItem;
} & PropsWithChildren;

const SettingsDataModelFieldPreviewCard: FC<
  SettingsDataModelFieldPreviewCardProps
> = ({
  objectMetadataItem,
  fieldMetadataItem,
  children,
  relationObjectMetadataItem,
}) => {
  const isLabelIdentifier
    = !!fieldMetadataItem?.id
      && !!fieldMetadataItem?.name
      && isLabelIdentifierField({
        fieldMetadataItem: {
          id: fieldMetadataItem.id,
          name: fieldMetadataItem.name,
        },
        objectMetadataItem: objectMetadataItem as any,
      });

  const fieldPreviewValue = useFieldPreviewValue({
    fieldMetadataItem: (fieldMetadataItem ?? {}) as any,
    relationObjectMetadataItem,
    skip: isLabelIdentifier,
  });

  return (
    <>
      <div className="flex justify-between items-start gap-1">
        <SelectorWithIcon
          className="text-333333"
          icon={
            <IconMapping icon={objectMetadataItem?.icon as any} size={18} />
          }
          title={objectMetadataItem?.labelSingular ?? ''}
        />

        <StatusObject
          isActive={objectMetadataItem?.isActive}
          isCustom={objectMetadataItem?.isCustom}
        />
      </div>
      <SelectorWrapper className="p-2 bg-white items-start">
        {children || (
          <>
            <FieldObjectSettingProvider
              isLabelIdentifier={isLabelIdentifier}
              fieldDefinition={{
                fieldMetadataId: fieldMetadataItem?.id ?? '',
                defaultValue: fieldPreviewValue,
                iconName: 'FieldIcon',
                label: fieldMetadataItem?.label ?? '',
                metadata: {
                  objectMetadataNameSingular:
                    objectMetadataItem?.nameSingular ?? '',
                  relationObjectMetadataNameSingular:
                    relationObjectMetadataItem?.nameSingular ?? '',
                  settings: fieldMetadataItem?.settings,
                  options: fieldMetadataItem?.options ?? [],
                  fieldName: fieldMetadataItem?.name ?? '',
                },
                type: fieldMetadataItem?.type as any,
              }}
              isReadOnly={false}
            >
              <SelectorWithIcon
                className="gap-1 [&>span]:whitespace-nowrap"
                icon={(
                  <IconMapping
                    icon={fieldMetadataItem?.icon as any}
                    size={16}
                  />
                )}
                title={`${fieldMetadataItem?.label}:`}
              />
              <SettingsDataModelFieldPreviewForm
                fieldMetadataItem={fieldMetadataItem}
              />
            </FieldObjectSettingProvider>
          </>
        )}
      </SelectorWrapper>
    </>
  );
};

export default SettingsDataModelFieldPreviewCard;
