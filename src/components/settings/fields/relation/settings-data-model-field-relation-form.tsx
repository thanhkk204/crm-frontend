import type { FieldMetadataItem, ObjectMetadataItem } from '@/types/graphql';
import { SelectField } from '@/components/custom-fields/select-field';
import RenderWithIcon from '@/components/custom-fields/select-field/render-with-icon';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import WapperField from '@/components/custom-fields/wapper-field';
import IconMapping from '@/components/ui/icon-mapping';
import { SelectorWrapper, SelectorWrapperIcon } from '@/components/ui/selector';
import { FIELD_NAME_MAXIMUM_LENGTH } from '@/constants/field-name-maximum-length';
import { RELATION_TYPES } from '@/constants/relation-types';
import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { RelationDefinitionType } from '@/generated/graphql';
import { isObjectMetadataAvailableForRelation } from '@/helpers/object-metadata/is-object-metadata-available-for-relation';
import { useRelationSettingsFormInitialValues } from '@/hooks/object-metadata/use-relation-settings-form-initial-values';
import { fieldMetadataItemSchema } from '@/validations/field-metadata-item-schema';
import { useEffect, useMemo, useState } from 'react';
import { z } from 'zod';

// eslint-disable-next-line react-refresh/only-export-components
export const settingsDataModelFieldRelationFormSchema = z.object({
  relation: z.object({
    field: fieldMetadataItemSchema()
      .pick({
        icon: true,
        label: true,
      })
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
  onFormChange?: (values: SettingsDataModelFieldRelationFormValues) => void;
};

const RELATION_TYPE_OPTIONS = Object.entries(RELATION_TYPES)
  .filter(
    ([value]) =>
      RelationDefinitionType.ONE_TO_ONE !== value
      && RelationDefinitionType.MANY_TO_MANY !== value,
  )
  .map(([value, { label, Icon }]) => ({
    label,
    value: value as RelationDefinitionType,
    Icon,
  }));

export const SettingsDataModelFieldRelationForm = ({
  fieldMetadataItem,
  objectMetadataItem,
  onFormChange,
}: SettingsDataModelFieldRelationFormProps) => {
  const { objectItems } = useObjectItemsProvider();

  const {
    disableFieldEdition,
    disableRelationEdition,
    initialRelationFieldMetadataItem,
    initialRelationObjectMetadataItem,
    initialRelationType,
  } = useRelationSettingsFormInitialValues({
    fieldMetadataItem,
    objectMetadataItem,
  });

  const [selectedRelationType, setSelectedRelationType] = useState(initialRelationType);
  const [selectedObjectId, setSelectedObjectId] = useState(initialRelationObjectMetadataItem?.id || '');
  console.warn('Form State - selectedObjectId:', selectedObjectId);
  const [fieldIcon, _setFieldIcon] = useState(initialRelationFieldMetadataItem.icon || '');
  const [fieldLabel, setFieldLabel] = useState(initialRelationFieldMetadataItem.label || '');

  console.warn('Form State - selectedRelationType:', selectedRelationType);
  console.warn('Form State - selectedObjectId:', selectedObjectId);
  console.warn('Form State - fieldIcon:', fieldIcon);
  console.warn('Form State - fieldLabel:', fieldLabel);

  const selectedObjectMetadataItem = useMemo(() => {
    return objectItems.find(item => item.id === selectedObjectId);
  }, [objectItems, selectedObjectId]);

  const optionsObject = useMemo(() => objectItems
    .filter(isObjectMetadataAvailableForRelation)
    .map(objectMetadataItem => ({
      label: objectMetadataItem.labelPlural,
      value: objectMetadataItem.id,
      Icon: objectMetadataItem.icon,
    })), [objectItems]);

  // Notify parent component of form changes
  useEffect(() => {
    if (onFormChange) {
      // Không yêu cầu selectedObjectId và selectedRelationType để pass validation
      const formValues: SettingsDataModelFieldRelationFormValues = {
        relation: {
          type: selectedRelationType,
          objectMetadataId: selectedObjectId,
          field: {
            icon: fieldIcon,
            label: fieldLabel,
          },
        },
      };
      console.warn('Form Values before validation:', formValues); // Log form values

      // Vẫn thực hiện validation để log lỗi, nhưng luôn gọi onFormChange
      try {
        settingsDataModelFieldRelationFormSchema.parse(formValues);
      } catch (error) {
        if (error instanceof z.ZodError) {
          console.error('Validation Errors (Form):', error.errors);
          // Log chi tiết từng lỗi
          error.errors.forEach((err, index) => {
            console.error(`Error ${index + 1}:`, JSON.stringify(err));
          });
        } else {
          console.error('An unexpected error occurred (Form):', error);
        }
      }
      // Luôn gọi onFormChange để truyền dữ liệu lên component cha
      onFormChange(formValues);
    }
  }, [selectedRelationType, selectedObjectId, fieldIcon, fieldLabel]);

  return (
    <SelectorWrapper className="grid grid-cols-2 gap-5">
      <SelectField
        hiddenInput
        hiddenClearable
        disabled={disableRelationEdition}
        selected={selectedRelationType}
        options={RELATION_TYPE_OPTIONS}
        label="Relation type"
        renderItem={RenderWithIcon}
        renderValue={RenderWithIcon as any}
        onChangeSelected={(value) => {
          if (value) {
            setSelectedRelationType(value as RelationDefinitionType);
          }
        }}
      />
      <SelectField
        hiddenInput
        hiddenClearable
        disabled={disableRelationEdition}
        selected={selectedObjectId}
        options={optionsObject}
        label="Object destination"
        renderItem={RenderWithIcon}
        renderValue={RenderWithIcon as any}
        onChangeSelected={(value) => {
          if (value) {
            console.warn('Object destination changed to:', value);
            setSelectedObjectId(value as string);
          }
        }}
      />
      <WapperField
        label={
          selectedObjectMetadataItem
            ? `Field on ${
                selectedRelationType === RelationDefinitionType.MANY_TO_ONE
                  ? (selectedObjectMetadataItem.labelSingular || '')
                  : (selectedObjectMetadataItem.labelPlural || '')
              }`.trim()
            : 'Field on'
        }
        classWapper="col-span-2"
      >
        <div className="flex gap-2">
          <SelectorWrapperIcon className="size-9 border flex-shrink-0">
            <IconMapping
              size={18}
              icon={fieldIcon as any}
              onClick={() => {
                // TODO: Implement icon picker
              }}
            />
          </SelectorWrapperIcon>
          <InputField
            name="relation.field.label"
            placeholder="Field name"
            classWapper="flex-1"
            value={fieldLabel}
            disabled={disableFieldEdition}
            onChange={e => setFieldLabel(e.target.value)}
            maxLength={FIELD_NAME_MAXIMUM_LENGTH}
          />
        </div>
      </WapperField>
    </SelectorWrapper>
  );
};
