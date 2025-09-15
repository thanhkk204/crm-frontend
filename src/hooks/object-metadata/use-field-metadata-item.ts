'use client';
import type { Field } from '@/generated/graphql';
import type { FieldMetadataItem } from '@/types/graphql';
import { useRouter } from 'next/navigation';
import { FieldMetadataType } from '@/generated/graphql';
import { formatFieldMetadataItemInput } from '@/utils/format-field-metadata-item-input';
import { useCreateOneFieldMetadataItem } from './use-create-one-field-metadata-item';
import { useDeleteOneFieldMetadataItem } from './use-delete-one-field-metadata-item';
import { useDeleteOneRelationMetadataItem } from './use-delete-one-relation-metadata-item';
import { useUpdateOneFieldMetadataItem } from './use-update-one-field-metadata-item';

export const useFieldMetadataItem = () => {
  const router = useRouter();
  const { createOneFieldMetadataItem } = useCreateOneFieldMetadataItem();
  const { updateOneFieldMetadataItem, loading }
    = useUpdateOneFieldMetadataItem();
  const { deleteOneFieldMetadataItem } = useDeleteOneFieldMetadataItem();
  const { deleteOneRelationMetadataItem } = useDeleteOneRelationMetadataItem();
  const isProgress = loading;

  const createMetadataField = (
    input: Pick<
      Field,
      | 'name'
      | 'label'
      | 'icon'
      | 'description'
      | 'defaultValue'
      | 'type'
      | 'options'
      | 'settings'
      | 'isLabelSyncedWithName'
    > & {
      objectMetadataId: string;
    },
  ) => {
    const formattedInput = formatFieldMetadataItemInput(input);

    return createOneFieldMetadataItem({
      ...formattedInput,
      objectMetadataId: input.objectMetadataId,
      type: input.type,
      label: formattedInput.label ?? '',
      name: formattedInput.name ?? '',
      isLabelSyncedWithName: formattedInput.isLabelSyncedWithName ?? true,
    });
  };

  const activateMetadataField = (
    fieldMetadataId: string,
    objectMetadataId: string,
  ) => {
    updateOneFieldMetadataItem({
      objectMetadataId,
      fieldMetadataIdToUpdate: fieldMetadataId,
      updatePayload: { isActive: true },
    });
    router.refresh();
  };

  const deactivateMetadataField = (
    fieldMetadataId: string,
    objectMetadataId: string,
  ) => {
    updateOneFieldMetadataItem({
      objectMetadataId,
      fieldMetadataIdToUpdate: fieldMetadataId,
      updatePayload: { isActive: false },
    });
    router.refresh();
  };

  const deleteMetadataField = (metadataField: FieldMetadataItem) => {
    return metadataField.type === FieldMetadataType.RELATION
      ? deleteOneRelationMetadataItem(
          metadataField?.relation?.sourceFieldMetadata?.id,
        )
      : deleteOneFieldMetadataItem(metadataField.id);
  };

  return {
    activateMetadataField,
    createMetadataField,
    deactivateMetadataField,
    deleteMetadataField,
    isProgress,
  };
};
