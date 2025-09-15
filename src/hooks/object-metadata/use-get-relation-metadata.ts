'use client';
import type { FieldMetadataItem } from '@/types/graphql';
import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { FieldMetadataType } from '@/generated/graphql';
import { useCallback } from 'react';

export const useGetRelationMetadata = () => {
  const { handleFindObjItems } = useObjectItemsProvider();

  return useCallback(
    ({
      fieldMetadataItem,
    }: {
      fieldMetadataItem: Pick<FieldMetadataItem, 'type' | 'relation'>;
    }) => {
      if (fieldMetadataItem.type !== FieldMetadataType.RELATION) {
        return null;
      }

      const relation = fieldMetadataItem.relation;

      if (!relation) {
        return null;
      }

      const relationObjectMetadataItem = handleFindObjItems(
        relation.targetObjectMetadata.nameSingular,
      );

      if (!relationObjectMetadataItem) {
        return null;
      }

      const relationFieldMetadataItem = relationObjectMetadataItem.fields.find(
        field => field.id === relation.targetFieldMetadata.id,
      );

      if (!relationFieldMetadataItem) {
        return null;
      }

      return {
        relationFieldMetadataItem,
        relationObjectMetadataItem,
        relationType: relation.type,
      };
    },
    [handleFindObjItems],
  );
};
