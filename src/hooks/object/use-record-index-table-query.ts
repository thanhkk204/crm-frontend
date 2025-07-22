import type { IApplyOneRecordFilter } from '@/types/fields/apply-record-filter';
import type { ObjectMetadataItem } from '@/types/graphql';
import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { useFindManyRecords } from '../object-record/use-find-many-records';
import { useFindManyRecordIndexTableParams } from './use-find-many-record-index-table-params';
import { useRecordTableRecordGqlFields } from './use-record-table-record-gql-fields';

export const useRecordIndexTableQuery = (objectNameSingular: string, recordFilters: IApplyOneRecordFilter[] = []) => {
  const { handleFindObjItems } = useObjectItemsProvider();
  const objectMetadataItem = handleFindObjItems(objectNameSingular) as ObjectMetadataItem;

  const params = useFindManyRecordIndexTableParams(objectNameSingular, recordFilters);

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
    totalCount: currentData?.totalCount ?? 0,
    refetch,
  };
};
