import type {
  IConfigTableDefault,
  IHandleFunc,
  ITableColumnFields,
} from './default';
import type { Lead } from '@/generated/graphql';

export type IColumnSalesActivities = {
  handleFormDetail?: IHandleFunc<Lead | undefined>;
  handleFormConversion?: IHandleFunc<Lead | undefined>;
  handleExportLead?: (lead: Lead) => void;
} & IConfigTableDefault<Lead | undefined>
& Pick<ITableColumnFields, 'fields' | 'objectMetadataItem'>;
