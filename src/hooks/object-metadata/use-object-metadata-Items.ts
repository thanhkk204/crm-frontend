'use client';
import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { useMemo } from 'react';

export const useObjectMetadataItems = () => {
  const { objectItems } = useObjectItemsProvider();

  const objectMetadataItems = useMemo(() => {
    if (!objectItems?.length) {
      return [];
    }

    return objectItems.map(item => ({
      ...item.node,
      fields: item.node.fieldsList || [],
      labelIdentifierFieldMetadataId: item.node.labelIdentifierFieldMetadataId || '',
      indexMetadatas: item.node.indexMetadatas?.edges?.map(edge => ({
        ...edge.node,
        indexFieldMetadatas: edge.node.indexFieldMetadatas?.edges?.map(fieldEdge => fieldEdge.node) || [],
      })) || [],
    }));
  }, [objectItems]);

  return {
    objectMetadataItems,
  };
};
