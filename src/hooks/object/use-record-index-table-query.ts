import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { useFindManyRecords } from '../object-record/use-find-many-records';
import { useFindManyRecordIndexTableParams } from './use-find-many-record-index-table-params';
import { useRecordTableRecordGqlFields } from './use-record-table-record-gql-fields';

export const useRecordIndexTableQuery = (objectNameSingular: string) => {
  const { handleFindObjItems } = useObjectItemsProvider();
  const objectMetadataItem = handleFindObjItems(objectNameSingular) as any;

  const params = useFindManyRecordIndexTableParams(objectNameSingular);

  const recordGqlFields = useRecordTableRecordGqlFields({ objectMetadataItem });

  const { data: records, loading, refetch } = useFindManyRecords(
    {
      ...params,
      recordGqlFields,
    },
  );
  const currentData = records?.[objectNameSingular];

  return {
    records: currentData?.edges ?? [],
    loading,
    hasNextPage: currentData?.pageInfo?.hasNextPage,
    objectMetadataItem,
    refetch,
  };
};
