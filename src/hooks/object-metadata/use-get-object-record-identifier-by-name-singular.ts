import type { ObjectRecordIdentifier } from '@/types/graphql';
import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { getObjectRecordIdentifier } from '@/helpers/object-metadata/get-object-record-identifier';
import { useCallback } from 'react';

export const useGetObjectRecordIdentifierByNameSingular = () => {
  const { handleFindObjItems } = useObjectItemsProvider();

  return useCallback(
    (record: any, objectNameSingular: string): ObjectRecordIdentifier => {
      const objectMetadataItem = handleFindObjItems(objectNameSingular);

      if (!objectMetadataItem) {
        throw new Error(
          `ObjectMetadataItem not found for objectNameSingular: ${objectNameSingular}`,
        );
      }

      return getObjectRecordIdentifier({
        objectMetadataItem,
        record,
      });
    },
    [handleFindObjItems],
  );
};
