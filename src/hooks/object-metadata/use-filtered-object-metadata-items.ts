import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { FeatureFlagKey } from '@/generated/graphql';
import { useCallback, useMemo } from 'react';
import { useIsFeatureEnabled } from '../workspace/use-is-feature-enabled';
import { isWorkflowRelatedObjectMetadata } from './is-workflow-related-object-metadata';

export const useFilteredObjectMetadataItems = () => {
  const { objectItems } = useObjectItemsProvider();

  const isWorkflowEnabled = useIsFeatureEnabled(
    FeatureFlagKey.IsWorkflowEnabled,
  );

  const isWorkflowToBeFiltered = useCallback(
    (nameSingular: string) => {
      return (
        !isWorkflowEnabled && isWorkflowRelatedObjectMetadata(nameSingular)
      );
    },
    [isWorkflowEnabled],
  );

  const activeObjectMetadataItems = useMemo(
    () =>
      objectItems.filter(
        ({ isActive, isSystem, nameSingular }) =>
          isActive && !isSystem && !isWorkflowToBeFiltered(nameSingular),
      ),
    [isWorkflowToBeFiltered, objectItems],
  );

  const alphaSortedActiveObjectMetadataItems = activeObjectMetadataItems.sort(
    (a, b) => {
      if (a.nameSingular < b.nameSingular) {
        return -1;
      }
      if (a.nameSingular > b.nameSingular) {
        return 1;
      }
      return 0;
    },
  );

  const inactiveObjectMetadataItems = objectItems.filter(
    ({ isActive, isSystem }) => !isActive && !isSystem,
  );

  const findActiveObjectMetadataItemByNamePlural = (namePlural: string) =>
    activeObjectMetadataItems.find(
      activeObjectMetadataItem =>
        activeObjectMetadataItem.namePlural === namePlural,
    );

  const findObjectMetadataItemById = (id: string) =>
    objectItems.find(
      objectMetadataItem => objectMetadataItem.id === id,
    );

  const findObjectMetadataItemByNamePlural = (namePlural: string) =>
    objectItems.find(
      objectMetadataItem => objectMetadataItem.namePlural === namePlural,
    );

  return {
    activeObjectMetadataItems,
    findObjectMetadataItemById,
    findObjectMetadataItemByNamePlural,
    findActiveObjectMetadataItemByNamePlural,
    inactiveObjectMetadataItems,
    objectItems,
    alphaSortedActiveObjectMetadataItems,
  };
};
