import type { TUseRecordIndexTableQueryPayload } from '@/hooks/object/use-record-index-table-query';
import type { IApplyOneRecordFilter } from '@/types/fields/apply-record-filter';
import { useState } from 'react';
import { useRecordIndexTableQuery } from '@/hooks/object/use-record-index-table-query';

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
