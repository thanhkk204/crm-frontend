'use client';
import type { FieldMetadataItem } from '@/types/graphql';
import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { FieldMetadataType } from '@/generated/graphql';
import { useCallback } from 'react';

export const useGetRelationMetadata = () => {
  const { handleFindObjItems } = useObjectItemsProvider();

  return useCallback(({
    fieldMetadataItem,
  }: {
    fieldMetadataItem: Pick<
      FieldMetadataItem,
          'type' | 'relationDefinition'
    >;
  }) => {
    if (fieldMetadataItem.type !== FieldMetadataType.RELATION) {
      return null;
    }

    const relationDefinition = fieldMetadataItem.relationDefinition;

    if (!relationDefinition) {
      return null;
    }

    const relationObjectMetadataItem = handleFindObjItems(relationDefinition.targetObjectMetadata.nameSingular);

    if (!relationObjectMetadataItem) {
      return null;
    }

    const relationFieldMetadataItem
          = relationObjectMetadataItem.fields.find(
            field => field.id === relationDefinition.targetFieldMetadata.id,
          );

    if (!relationFieldMetadataItem) {
      return null;
    }

    return {
      relationFieldMetadataItem,
      relationObjectMetadataItem,
      relationType: relationDefinition.direction,
    };
  }, [handleFindObjItems]);
};
