'use client';
import type { ObjectMetadataItem } from '@/types/graphql';
import { useSearchParams } from 'next/navigation';
import { useMemo } from 'react';
import { useViews } from '@/contexts/views-provider';
import { getVisibleHiddenField } from '@/utils/fields/get-visible-hidden-field';
import { useFilterableFieldMetadataItems } from '../workspace/use-filterable-field-metadata-items';

export const useViewFieldMetadata = (
  objectMetadataItem?: ObjectMetadataItem,
) => {
  const searchParams = useSearchParams();
  const { handleFindViewByObjectItem, handleFindViewById } = useViews();
  const viewId = searchParams.get('viewId');
  const view = useMemo(
    () =>
      viewId
        ? handleFindViewById(viewId)
        : handleFindViewByObjectItem(objectMetadataItem?.id),
    [
      handleFindViewByObjectItem,
      objectMetadataItem,
      viewId,
      handleFindViewById,
    ],
  );
  const { filterableFieldMetadataItems } = useFilterableFieldMetadataItems(
    objectMetadataItem?.id ?? '',
  );

  const { visibleFields, hiddenFields } = useMemo(() => {
    return getVisibleHiddenField({
      filterableFieldMetadataItems,
      view,
      labelIdentifierFieldMetadataId:
        objectMetadataItem?.labelIdentifierFieldMetadataId,
    });
  }, [view, filterableFieldMetadataItems, objectMetadataItem]);

  return useMemo(() => {
    return {
      visibleFields,
      hiddenFields,
      view,
      filterableFieldMetadataItems,
    };
  }, [visibleFields, hiddenFields, view, filterableFieldMetadataItems]);
};
