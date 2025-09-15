import type { CurrentWorkspace } from '@/types/graphql';
import { useMemo } from 'react';
import { useAuth } from '@/contexts/auth-provider';
import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { FeatureFlagKey } from '@/generated/graphql';
import { getFilterFilterableFieldMetadataItems } from '@/helpers/filter/get-filter-filterable-field-metadata-items';
import { checkIfFeatureFlagIsEnabledOnWorkspace } from '@/utils/workspace/check-if-feature-flag-is-enabled-on-workspace';

export const useFilterableFieldMetadataItems = (
  objectMetadataItemId: string,
) => {
  const { currentWorkspace } = useAuth();
  const { handleFindObjItemsById } = useObjectItemsProvider();
  const objectMetadataItem = useMemo(
    () => handleFindObjItemsById(objectMetadataItemId),
    [objectMetadataItemId, handleFindObjItemsById],
  );

  const isJsonFeatureFlagEnabled = checkIfFeatureFlagIsEnabledOnWorkspace(
    FeatureFlagKey.IS_JSON_FILTER_ENABLED,
    currentWorkspace as CurrentWorkspace,
  );

  const filterFilterableFieldMetadataItems
    = getFilterFilterableFieldMetadataItems({
      isJsonFilterEnabled: isJsonFeatureFlagEnabled,
    });

  const filterableFieldMetadataItems = useMemo(() => {
    if (!objectMetadataItem) {
      return [];
    }
    return objectMetadataItem.fields.filter(filterFilterableFieldMetadataItems);
  }, [objectMetadataItem, filterFilterableFieldMetadataItems]);

  return { filterableFieldMetadataItems };
};
