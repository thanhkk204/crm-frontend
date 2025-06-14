import type { RelationType } from '@/generated/graphql';
import type { FieldMetadataItem, ObjectMetadataItem } from '@/types/graphql';
import { SelectField } from '@/components/custom-fields/select-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import WapperField from '@/components/custom-fields/wapper-field';
import { SelectorWrapper, SelectorWrapperIcon } from '@/components/ui/selector';
import { RELATION_TYPES } from '@/constants/relation-types';
import { RelationDefinitionType } from '@/generated/graphql';
import { fieldMetadataItemSchema } from '@/validations/field-metadata-item-schema';
import { IconUser } from '@tabler/icons-react';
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
  fieldMetadataItem?: Pick<FieldMetadataItem, 'type'>;
  objectMetadataItem?: ObjectMetadataItem;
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
}: SettingsDataModelFieldRelationFormProps) => {
  console.warn('🚀 ~ objectMetadataItem:', objectMetadataItem);
  console.warn('🚀 ~ fieldMetadataItem:', fieldMetadataItem);

  return (
    <SelectorWrapper className="grid grid-cols-2 gap-5">
      <SelectField disabled hiddenInput name="ss" options={RELATION_TYPE_OPTIONS} label="Relation type" />
      <SelectField disabled hiddenInput name="ss" options={[]} label="Object destination" />
      <WapperField
        label="Field on Opportunities"
        classWapper="col-span-2"
      >
        <InputField
          name="nams"
          placeholder="Field name"
          classWapper="[&>div]:flex [&>div]:items-center [&>div]:gap-2"
          startContent={(
            <SelectorWrapperIcon className="size-9 border flex-shrink-0">
              <IconUser size={18} />
            </SelectorWrapperIcon>
          )}
        />
      </WapperField>
    </SelectorWrapper>
  );
};
