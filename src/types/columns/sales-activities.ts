import type { Lead } from '@/generated/graphql';
import type {
  IConfigTableDefault,
  IHandleFunc,
  ITableColumnFields,
} from './default';

export type IColumnSalesActivities = {
  handleFormDetail?: IHandleFunc<Lead | undefined>;
  handleFormConversion?: IHandleFunc<Lead | undefined>;
  handleExportLead?: (lead: Lead) => void;
} & IConfigTableDefault<Lead | undefined> &
Pick<ITableColumnFields, 'fields' | 'objectMetadataItem'>;
