import type { Lead } from '@/generated/graphql';
import type { IConfigTableDefault, ITableColumnFields } from './default';

export type IColumnTableLeads = {
} & IConfigTableDefault<Lead | undefined> & Pick<ITableColumnFields, 'fields' | 'objectMetadataItem'>;
