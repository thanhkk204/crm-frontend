import type { ObjectMetadataItem } from '@/types/graphql';
import { useViews } from '@/contexts/views-provider';
import { getVisibleHiddenField } from '@/utils/fields/get-visible-hidden-field';
import { useMemo } from 'react';
import { useFilterableFieldMetadataItems } from '../workspace/use-filterable-field-metadata-items';

export const useViewFieldMetadata = (objectMetadataItem?: ObjectMetadataItem) => {
  const { handleFindViewByObjectItem } = useViews();
  const view = useMemo(() => handleFindViewByObjectItem(objectMetadataItem?.id), [handleFindViewByObjectItem, objectMetadataItem]);
  const { filterableFieldMetadataItems } = useFilterableFieldMetadataItems(objectMetadataItem?.id ?? '');

  const { visibleFields, hiddenFields } = useMemo(() => {
    return getVisibleHiddenField({ filterableFieldMetadataItems, view, labelIdentifierFieldMetadataId: objectMetadataItem?.labelIdentifierFieldMetadataId });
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
