import type {
  CombinedFindManyRecordsQueryResult,
  ObjectMetadataItem,
  RecordGqlOperationSignature,
} from '@/types/graphql';
import { useQuery } from '@apollo/client';
import { EMPTY_QUERY } from '@/constants/empty-query';
import { useGenerateCombinedFindManyRecordsQuery } from './use-generate-combined-find-many-records-query';

export const useCombinedGetTotalCount = ({
  objectMetadataItems,
  skip = false,
}: {
  objectMetadataItems: ObjectMetadataItem[];
  skip?: boolean;
}) => {
  const operationSignatures = objectMetadataItems.map(
    objectMetadataItem =>
      ({
        objectNameSingular: objectMetadataItem.nameSingular,
        variables: {},
        fields: {
          id: true,
        },
      }) satisfies RecordGqlOperationSignature,
  );

  const findManyQuery = useGenerateCombinedFindManyRecordsQuery({
    operationSignatures,
  });

  const { data } = useQuery<CombinedFindManyRecordsQueryResult>(
    findManyQuery ?? EMPTY_QUERY,
    {
      skip,
    },
  );

  const totalCountByObjectMetadataItemNamePlural = Object.fromEntries(
    Object.entries(data ?? {}).map(([namePlural, objectRecordConnection]) => [
      namePlural,
      objectRecordConnection.totalCount,
    ]),
  );

  return {
    totalCountByObjectMetadataItemNamePlural,
  };
};
