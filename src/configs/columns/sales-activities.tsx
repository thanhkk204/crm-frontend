import type { TColumnsTable } from '@/components/react-table-grid-custom/types';
import type { IColumnSalesActivities } from '@/types/columns/sales-activities';
import { tableColumnFields } from './default';

export const columnSalesActivities = ({
  fields,
  objectMetadataItem,
}: IColumnSalesActivities): TColumnsTable<any> => [
  ...tableColumnFields<any>({ fields, objectMetadataItem }),
];
