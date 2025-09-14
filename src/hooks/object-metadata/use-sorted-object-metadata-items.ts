import type { ObjectMetadataItem } from '@/types/graphql';
import { useMemo } from 'react';
import { ORDERED_STANDARD_OBJECTS } from '@/constants/object';

export const useSortedObjectMetadataItems = (
  objectMetadataItems: ObjectMetadataItem[] = [],
) => {
  const sortedStandardObjectMetadataItems = useMemo(() => {
    return [...objectMetadataItems]
      .filter(item => ORDERED_STANDARD_OBJECTS.includes(item.nameSingular))
      .sort((objectMetadataItemA, objectMetadataItemB) => {
        const indexA = ORDERED_STANDARD_OBJECTS.indexOf(
          objectMetadataItemA.nameSingular,
        );
        const indexB = ORDERED_STANDARD_OBJECTS.indexOf(
          objectMetadataItemB.nameSingular,
        );
        if (indexA === -1 || indexB === -1) {
          return objectMetadataItemA.nameSingular.localeCompare(
            objectMetadataItemB.nameSingular,
          );
        }
        return indexA - indexB;
      });
  }, [objectMetadataItems]);

  const sortedCustomObjectMetadataItems = useMemo(() => {
    return [...objectMetadataItems]
      .filter(item => !ORDERED_STANDARD_OBJECTS.includes(item.nameSingular))
      .sort((objectMetadataItemA, objectMetadataItemB) => {
        return new Date(objectMetadataItemA.createdAt)
          < new Date(objectMetadataItemB.createdAt)
          ? 1
          : -1;
      });
  }, [objectMetadataItems]);

  return useMemo(
    () => [
      ...sortedStandardObjectMetadataItems,
      ...sortedCustomObjectMetadataItems,
    ],
    [sortedStandardObjectMetadataItems, sortedCustomObjectMetadataItems],
  );
};
