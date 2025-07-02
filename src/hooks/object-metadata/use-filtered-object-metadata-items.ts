import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { useMemo } from 'react';

export const useFilteredObjectMetadataItems = () => {
  const { objectItems } = useObjectItemsProvider();

  const activeNonSystemObjectMetadataItems = useMemo(
    () =>
      objectItems.filter(
        ({ isActive, isSystem }) => isActive && !isSystem,
      ),
    [objectItems],
  );

  const activeObjectMetadataItems = useMemo(
    () => objectItems.filter(({ isActive }) => isActive),
    [objectItems],
  );

  const alphaSortedActiveNonSystemObjectMetadataItems = activeObjectMetadataItems.sort(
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

  const inactiveNonSystemObjectMetadataItems = objectItems.filter(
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
    activeNonSystemObjectMetadataItems,
    activeObjectMetadataItems,
    findObjectMetadataItemById,
    findObjectMetadataItemByNamePlural,
    findActiveObjectMetadataItemByNamePlural,
    inactiveNonSystemObjectMetadataItems,
    objectItems,
    alphaSortedActiveNonSystemObjectMetadataItems,
  };
};
