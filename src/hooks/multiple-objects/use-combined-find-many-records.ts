import type {
  CombinedFindManyRecordsQueryResult,
  RecordGqlOperationSignature,
} from '@/types/graphql';
import { useQuery } from '@apollo/client';
import { EMPTY_QUERY } from '@/constants/empty-query';
import { getRecordsFromRecordConnection } from '@/utils/getRecordFromRecordConnection';
import { generateCombinedFindManyRecordsQueryVariables } from '@/utils/multiple-objects/generate-combined-find-many-records-query-variables';
import { useGenerateCombinedFindManyRecordsQuery } from './use-generate-combined-find-many-records-query';

export const useCombinedFindManyRecords = ({
  operationSignatures,
  skip = false,
}: {
  operationSignatures: RecordGqlOperationSignature[];
  skip?: boolean;
}) => {
  const findManyQuery = useGenerateCombinedFindManyRecordsQuery({
    operationSignatures,
  });

  const queryVariables = generateCombinedFindManyRecordsQueryVariables({
    operationSignatures,
  });

  const { data, loading } = useQuery<CombinedFindManyRecordsQueryResult>(
    findManyQuery ?? EMPTY_QUERY,
    {
      skip,
      variables: queryVariables,
    },
  );

  const resultWithoutConnection = Object.fromEntries(
    Object.entries(data ?? {}).map(([namePlural, objectRecordConnection]) => [
      namePlural,
      getRecordsFromRecordConnection({
        recordConnection: objectRecordConnection,
      }),
    ]),
  );

  return {
    result: resultWithoutConnection,
    loading,
  };
};
