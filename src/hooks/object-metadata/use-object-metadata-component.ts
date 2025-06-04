'use client';

import type { TColumnsTable } from '@/components/react-table-grid-custom/types';
import type { ObjectMetadataItem } from '@/types/graphql';
import type { RecordGqlEdge } from '@/types/graphql/record/RecordGqlEdge';
import CellDisplayValue from '@/components/CellDisplayValue';
import { useObjectMetadataItems } from '@/hooks/object-metadata/use-object-metadata-Items';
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
};

/**
 * Hook for managing object metadata component data and logic
 */
export const useObjectMetadataComponent = ({
  namePlural,
}: UseObjectMetadataComponentProps): UseObjectMetadataComponentReturn => {
  const { objectMetadataItems } = useObjectMetadataItems();
  const objectMetadataItem = objectMetadataItems?.find(
    item => item.namePlural === namePlural,
  ) as ObjectMetadataItem;

  const { data, loading, error } = useFindManyRecords({
    objectNameSingular: namePlural,
  });

  const records = data?.[objectMetadataItem?.namePlural]?.edges || [];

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
  };
};
