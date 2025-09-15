import { useMemo } from 'react';
import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { filterSortableFieldMetadataItems } from '@/helpers/filter/filter-sortable-field-meta-data-items';
import { isDefined } from '@/utils/isDefined';

export const useAvailableFieldMetadataItemsForSort = (
  objectMetadataItemId?: string,
) => {
  const { handleFindObjItemsById } = useObjectItemsProvider();

  const objectMetadataItem = useMemo(
    () => handleFindObjItemsById(objectMetadataItemId),
    [objectMetadataItemId, handleFindObjItemsById],
  );

  if (!isDefined(objectMetadataItem)) {
    return [];
  }

  const availableFieldMetadataItemsForSort = objectMetadataItem.fields.filter(
    filterSortableFieldMetadataItems,
  );

  return availableFieldMetadataItemsForSort;
};
