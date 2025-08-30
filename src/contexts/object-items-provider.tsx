'use client';
import type { ObjectMetadataItem } from '@/types/graphql';
import type { FC, PropsWithChildren } from 'react';
import { createContext, use, useCallback, useMemo } from 'react';

type ObjectItemsProviderProps = {
  objectItems: ObjectMetadataItem[];
} & PropsWithChildren;

type IObjectItemsProviderValue = Pick<
  ObjectItemsProviderProps,
  'objectItems'
> & {
  handleFindObjItems: (nameSingular: string) => ObjectMetadataItem | undefined;
  objectItems: ObjectMetadataItem[];
  handleFindObjItemsById: (id?: string) => ObjectMetadataItem | undefined;
};

const ObjectItemsProviderContext = createContext<IObjectItemsProviderValue>({
  objectItems: [],
  handleFindObjItems: () => undefined,
  handleFindObjItemsById: () => undefined,
});

const ObjectItemsProvider: FC<ObjectItemsProviderProps> = ({
  children,
  objectItems,
}) => {
  const handleFindObjItems = useCallback(
    (name?: string) => {
      return objectItems?.find((item) => {
        return item?.nameSingular === name || name === item?.namePlural;
      });
    },
    [objectItems],
  );

  const handleFindObjItemsById = useCallback(
    (id?: string) => {
      return objectItems?.find((item) => {
        return item?.id === id;
      });
    },
    [objectItems],
  );

  const values = useMemo(() => {
    return {
      objectItems: objectItems ?? [],
      handleFindObjItems,
      handleFindObjItemsById,
    };
  }, [objectItems, handleFindObjItems, handleFindObjItemsById]);
  return (
    <ObjectItemsProviderContext value={values}>
      {children}
    </ObjectItemsProviderContext>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useObjectItemsProvider = () => use(ObjectItemsProviderContext);

export default ObjectItemsProvider;
