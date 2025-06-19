'use client';

import type { TColumnsTable } from '@/components/react-table-grid-custom/types';
import type { ObjectMetadataItem } from '@/types/graphql';
import type { RecordGqlEdge } from '@/types/graphql/record/RecordGqlEdge';
import CellDisplayValue from '@/components/CellDisplayValue';
import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { useFindManyRecords } from '@/hooks/object-record/use-find-many-records';
import { createElement } from 'react';

type UseObjectMetadataComponentProps = {
  namePlural: string;
};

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
}: UseObjectMetadataComponentProps): UseObjectMetadataComponentReturn => {
  const { handleFindObjItems } = useObjectItemsProvider();
  const objectMetadataItem = handleFindObjItems(namePlural) as ObjectMetadataItem;
  const { data, loading, error, refetch } = useFindManyRecords({
    objectNameSingular: namePlural,
  });
  const currentData = data?.[objectMetadataItem?.namePlural];
  const records = currentData?.edges || [];
  const totalCount = currentData?.totalCount ?? 0;

  // Generate columns for the table
  const columns: TColumnsTable<RecordGqlEdge> = objectMetadataItem?.fields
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
