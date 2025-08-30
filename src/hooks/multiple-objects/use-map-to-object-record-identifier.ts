import type { ObjectRecord } from '@/types/graphql';
import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { getObjectRecordIdentifier } from '@/helpers/object-metadata/get-object-record-identifier';

export const useMapToObjectRecordIdentifier = ({
  objectNameSingular,
}: {
  objectNameSingular: string;
}) => {
  const { handleFindObjItems } = useObjectItemsProvider();

  const objectMetadataItem = handleFindObjItems(objectNameSingular) as any;

  const mapToObjectRecordIdentifier = (record: ObjectRecord) => {
    return getObjectRecordIdentifier({
      objectMetadataItem,
      record: record?.node,
    });
  };

  return { mapToObjectRecordIdentifier };
};
