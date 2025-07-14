import type { Lead } from '@/generated/graphql';
import type { IConfigTableDefault } from './default';

export type IColumnTableLeads = {} & IConfigTableDefault<Lead | undefined>;
