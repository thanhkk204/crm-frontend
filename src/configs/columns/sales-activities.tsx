import type { TColumnsTable } from '@/components/react-table-grid-custom/types';
import type { IColumnTableLeads } from '@/types/columns/sales-activities';
import { tableColumnFields } from './default';

export const columnTableLeads = ({
  fields,
  objectMetadataItem,
}: IColumnTableLeads): TColumnsTable<any> => [
  ...tableColumnFields<any>({ fields, objectMetadataItem }),
];
