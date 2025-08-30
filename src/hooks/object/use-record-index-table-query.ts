import type { IApplyOneRecordFilter } from '@/types/fields/apply-record-filter';
import type { ObjectMetadataItem } from '@/types/graphql';
import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { useFindManyRecords } from '../object-record/use-find-many-records';
import { useFindManyRecordIndexTableParams } from './use-find-many-record-index-table-params';
import { useRecordTableRecordGqlFields } from './use-record-table-record-gql-fields';

export type TUseRecordIndexTableQueryPayload = {
  objectNameSingular: string;
  recordFilters: IApplyOneRecordFilter[];
  cursor?: string;
};

export const useRecordIndexTableQuery = ({
  objectNameSingular,
  cursor,
  recordFilters,
}: TUseRecordIndexTableQueryPayload) => {
  const { handleFindObjItems } = useObjectItemsProvider();
  const objectMetadataItem = handleFindObjItems(
    objectNameSingular,
  ) as ObjectMetadataItem;

  const params = useFindManyRecordIndexTableParams(
    objectNameSingular,
    recordFilters,
  );

  const recordGqlFields = useRecordTableRecordGqlFields({ objectMetadataItem });

  const {
    data: records,
    loading,
    refetch,
    fetchMore,
  } = useFindManyRecords({
    ...params,
    recordGqlFields,
    cursorFilter: {
      cursor,
    },
  });
  const currentData = records?.[objectNameSingular];

  return {
    records: currentData?.edges ?? [],
    loading,
    hasNextPage: currentData?.pageInfo?.hasNextPage,
    objectMetadataItem,
    totalCount: currentData?.totalCount ?? 0,
    lastCursor: currentData?.pageInfo?.endCursor,
    refetch,
    fetchMore,
  };
};
