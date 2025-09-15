import type { CustomerDisplayData } from '@/hooks/customers/use-customer-data';
import type { ExcelColumn } from '@/utils/exportToExcel';
import type { RefObject } from 'react';
import { useEffect } from 'react';
import { exportColumns } from '../constants/filter-options';

export const useExportData = (
  customers: CustomerDisplayData[],
  exportDataRef?: RefObject<{
    customers: any[];
    columns: ExcelColumn[];
  } | null>,
) => {
  useEffect(() => {
    if (exportDataRef) {
      exportDataRef.current = { customers, columns: exportColumns };
    }
  }, [customers, exportDataRef]);
};
