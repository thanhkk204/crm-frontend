import type { TUseRecordIndexTableQueryPayload } from '@/hooks/object/use-record-index-table-query';
import type { IApplyOneRecordFilter } from '@/types/fields/apply-record-filter';
import { useRecordIndexTableQuery } from '@/hooks/object/use-record-index-table-query';
import { useState } from 'react';

type IUseFindManyDefaultPayload = {} & TUseRecordIndexTableQueryPayload;

export const useFindManyDefault = ({
  objectNameSingular,
  recordFilters,
  cursor,
}: IUseFindManyDefaultPayload) => {
  const [applyRecordFilter, setApplyRecordFilter] = useState<
    IApplyOneRecordFilter[]
  >([]);
  const dataFindMany = useRecordIndexTableQuery({
    objectNameSingular,
    recordFilters,
    cursor,
  });

  return {
    ...dataFindMany,
    applyRecordFilter,
    setApplyRecordFilter,
  };
};
