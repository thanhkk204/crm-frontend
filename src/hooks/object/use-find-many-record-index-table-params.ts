import type { IApplyOneRecordFilter } from '@/types/fields/apply-record-filter';
import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { computeRecordGqlOperationFilter } from '@/helpers/filter/compute-view-record-gql-operation-filter';
import { turnSortsIntoOrderBy } from '@/helpers/filter/turn-sorts-into-order-by';
import { combineFilters } from '@/utils/filter/combine-filters';
import { useFilterValueDependencies } from '../workspace/use-filter-value-dependencies';

export const useFindManyRecordIndexTableParams = (
  objectNameSingular: string,
  recordFilters: IApplyOneRecordFilter[] = [],
) => {
  const { handleFindObjItems } = useObjectItemsProvider();
  const objectMetadataItem = handleFindObjItems(objectNameSingular) as any;

  const { filterValueDependencies } = useFilterValueDependencies();

  const stateFilter = computeRecordGqlOperationFilter({
    fields: objectMetadataItem?.fields ?? [],
    filterValueDependencies,
    recordFilterGroups: [],
    recordFilters,
  });

  const orderBy = turnSortsIntoOrderBy(objectMetadataItem, []);

  return {
    objectNameSingular,
    filter: combineFilters([stateFilter]),
    orderBy,
    // If we have a current record group definition, we only want to fetch 8 records by page
    ...({ limit: 500 }),
  };
};
