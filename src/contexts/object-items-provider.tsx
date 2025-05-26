'use client';
import type { ObjectMetadataItemsQueryList } from '@/types/graphql';
import type { FC, PropsWithChildren } from 'react';
import { ORDERED_STANDARD_OBJECTS } from '@/constants/object';
import { createContext, use, useMemo } from 'react';

type ObjectItemsProviderProps = {
  objectItems: ObjectMetadataItemsQueryList;
} & PropsWithChildren;

const ObjectItemsProviderContext = createContext<Pick<ObjectItemsProviderProps, 'objectItems'>>({
  objectItems: [],
});

// eslint-disable-next-line react/no-unstable-default-props
const ObjectItemsProvider: FC<ObjectItemsProviderProps> = ({ children, objectItems = [] }) => {
  const sortedStandardObjectMetadataItems = useMemo(() => [...(objectItems ?? [])].filter(item => ORDERED_STANDARD_OBJECTS.includes(item?.node?.nameSingular)).sort((objectMetadataItemA, objectMetadataItemB) => {
    const indexA = ORDERED_STANDARD_OBJECTS.indexOf(
      objectMetadataItemA.node?.nameSingular,
    );
    const indexB = ORDERED_STANDARD_OBJECTS.indexOf(
      objectMetadataItemB.node?.nameSingular,
    );
    if (indexA === -1 || indexB === -1) {
      return objectMetadataItemA.node?.nameSingular.localeCompare(
        objectMetadataItemB.node?.nameSingular,
      );
    }
    return indexA - indexB;
  }), [objectItems]);

  const sortedCustomObjectMetadataItems = useMemo(() => [...(objectItems ?? [])]
    .filter(item => !ORDERED_STANDARD_OBJECTS.includes(item?.node?.nameSingular) && item?.node?.isCustom), [objectItems]);

  const objectMetadataItemsForNavigationItems = useMemo(() => [
    ...sortedStandardObjectMetadataItems,
    ...sortedCustomObjectMetadataItems,
  ], [sortedStandardObjectMetadataItems, sortedCustomObjectMetadataItems]);

  const values = useMemo(() => {
    return { objectItems: objectMetadataItemsForNavigationItems };
  }, [objectMetadataItemsForNavigationItems]);

  return <ObjectItemsProviderContext value={values}>{children}</ObjectItemsProviderContext>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useObjectItemsProvider = () => use(ObjectItemsProviderContext);

export default ObjectItemsProvider;
