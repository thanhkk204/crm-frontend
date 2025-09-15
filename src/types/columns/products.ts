import type { Product } from '@/generated/graphql';
import type { IConfigTableDefault } from './default';

export type ColumnTableProduct = {} & IConfigTableDefault<Product | undefined>;
