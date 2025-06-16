import type { RelationType } from '@/generated/graphql';
import type { FieldMetadataItem, ObjectMetadataItem } from '@/types/graphql';
import { SelectField } from '@/components/custom-fields/select-field';
import RenderWithIcon from '@/components/custom-fields/select-field/render-with-icon';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import WapperField from '@/components/custom-fields/wapper-field';
import IconMapping from '@/components/ui/icon-mapping';
import { SelectorWrapper, SelectorWrapperIcon } from '@/components/ui/selector';
import { RELATION_TYPES } from '@/constants/relation-types';
import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { RelationDefinitionType } from '@/generated/graphql';
import { isObjectMetadataAvailableForRelation } from '@/helpers/object-metadata/is-object-metadata-available-for-relation';
import { fieldMetadataItemSchema } from '@/validations/field-metadata-item-schema';
import { useMemo } from 'react';
import { z } from 'zod';

// eslint-disable-next-line react-refresh/only-export-components
export const settingsDataModelFieldRelationFormSchema = z.object({
  relation: z.object({
    field: fieldMetadataItemSchema()
      .pick({
        icon: true,
        label: true,
      })
      // NOT SURE IF THIS IS CORRECT
      .merge(
        fieldMetadataItemSchema()
          .pick({
            name: true,
            isLabelSyncedWithName: true,
          })
          .partial(),
      ),
    objectMetadataId: z.string().uuid(),
    type: z.enum(
      Object.keys(RELATION_TYPES) as [
        RelationDefinitionType,
        ...RelationDefinitionType[],
      ],
    ),
  }),
});

export type SettingsDataModelFieldRelationFormValues = z.infer<
  typeof settingsDataModelFieldRelationFormSchema
>;

type SettingsDataModelFieldRelationFormProps = {
  fieldMetadataItem?: Pick<FieldMetadataItem, 'type' | 'icon' | 'label'>;
  objectMetadataItem?: ObjectMetadataItem;
  type?: string;
};

const RELATION_TYPE_OPTIONS = Object.entries(RELATION_TYPES)
  .filter(
    ([value]) =>
      RelationDefinitionType.ONE_TO_ONE !== value
      && RelationDefinitionType.MANY_TO_MANY !== value,
  )
  .map(([value, { label, Icon }]) => ({
    label,
    value: value as RelationType,
    Icon,
  }));

export const SettingsDataModelFieldRelationForm = ({
  fieldMetadataItem,
  objectMetadataItem,
  type,
}: SettingsDataModelFieldRelationFormProps) => {
  const { objectItems } = useObjectItemsProvider();
  const optionsObject = useMemo(() => objectItems
    .filter(isObjectMetadataAvailableForRelation)
    .map(objectMetadataItem => ({
      label: objectMetadataItem.labelPlural,
      value: objectMetadataItem.id,
      Icon: objectMetadataItem.icon,
    })), [objectItems]);

  return (
    <SelectorWrapper className="grid grid-cols-2 gap-5">
      <SelectField
        hiddenInput
        hiddenClearable
        disabled
        selected={type}
        options={RELATION_TYPE_OPTIONS}
        label="Relation type"
        renderItem={RenderWithIcon}
        renderValue={RenderWithIcon as any}
      />
      <SelectField
        hiddenInput
        hiddenClearable
        disabled
        selected={objectMetadataItem?.id}
        options={optionsObject}
        label="Object destination"
        renderItem={RenderWithIcon}
        renderValue={RenderWithIcon as any}
      />
      <WapperField
        label="Field on Opportunities"
        classWapper="col-span-2"
      >
        <InputField
          name="nams"
          placeholder="Field name"
          classWapper="[&>div]:flex [&>div]:items-center [&>div]:gap-2"
          value={fieldMetadataItem?.label ?? ''}
          disabled
          startContent={(
            <SelectorWrapperIcon className="size-9 border flex-shrink-0">
              <IconMapping size={18} icon={fieldMetadataItem?.icon as any} />
            </SelectorWrapperIcon>
          )}
        />
      </WapperField>
    </SelectorWrapper>
  );
};
