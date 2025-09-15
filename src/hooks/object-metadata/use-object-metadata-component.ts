'use client';

import type { ObjectFilterViewsProps } from '@/components/filter/object/object-filter-views';
import type { TColumnsTable } from '@/components/react-table-grid-custom/types';
import type { ObjectMetadataItem } from '@/types/graphql';
import type { RecordGqlEdge } from '@/types/graphql/record/RecordGqlEdge';
import { createElement } from 'react';
import CellDisplayValue from '@/components/CellDisplayValue';
import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { computeRecordGqlOperationFilter } from '@/helpers/filter/compute-view-record-gql-operation-filter';
import { turnSortsIntoOrderBy } from '@/helpers/filter/turn-sorts-into-order-by';
import { useFindManyRecords } from '@/hooks/object-record/use-find-many-records';
import { useFilterValueDependencies } from '../workspace/use-filter-value-dependencies';

type UseObjectMetadataComponentProps = {
  namePlural: string;
} & Pick<ObjectFilterViewsProps, 'applyRecordFilter'>;

type UseObjectMetadataComponentReturn = {
  objectMetadataItem: ObjectMetadataItem | undefined;
  records: RecordGqlEdge[];
  columns: TColumnsTable<RecordGqlEdge>;
  loading: boolean;
  error: any;
  refetch: () => Promise<any>;
  totalCount: number;
};

/**
 * Hook for managing object metadata component data and logic
 */
export const useObjectMetadataComponent = ({
  namePlural,
  applyRecordFilter,
}: UseObjectMetadataComponentProps): UseObjectMetadataComponentReturn => {
  const { handleFindObjItems } = useObjectItemsProvider();
  const objectMetadataItem = handleFindObjItems(
    namePlural,
  ) as ObjectMetadataItem;

  const { filterValueDependencies } = useFilterValueDependencies();
  const requestFilters = computeRecordGqlOperationFilter({
    filterValueDependencies,
    recordFilters: applyRecordFilter ?? [],
    recordFilterGroups: [],
    fields: objectMetadataItem.fields,
  });
  const orderBy = turnSortsIntoOrderBy(
    objectMetadataItem,
    applyRecordFilter ?? [],
  );

  const { data, loading, error, refetch } = useFindManyRecords({
    objectNameSingular: namePlural,
    filter: requestFilters,
    orderBy,
  });
  const currentData = data?.[objectMetadataItem?.namePlural];
  const records = currentData?.edges || [];
  const totalCount = currentData?.totalCount ?? 0;

  // Generate columns for the table
  const columns: TColumnsTable<RecordGqlEdge>
    = objectMetadataItem?.fields
      ?.filter(field => field.isActive && !field.isSystem)
      .map((field) => {
        return {
          name: field.label,
          key: field.name,
          // Use CellDisplayValue component to render the cell content
          renderCell: ({ row }: { row: RecordGqlEdge }) =>
            createElement(CellDisplayValue, {
              recordId: row.node.id,
              fieldName: field.name,
              fieldType: field.type,
              objectMetadataItem,
            }),
        };
      }) || [];
  return {
    objectMetadataItem,
    records,
    columns,
    loading,
    error,
    refetch,
    totalCount,
  };
};
