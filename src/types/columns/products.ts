import type { IConfigTableDefault } from './default';
import type { Product } from '@/generated/graphql';

export type ColumnTableProduct = {} & IConfigTableDefault<Product | undefined>;
