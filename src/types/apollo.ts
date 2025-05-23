import type { OperationVariables, QueryOptions } from '@apollo/client';

export type PayloadApolloInit = {
  url: string;
  token?: string;
  initHeaders?: HeadersInit;
};

export type IApolloBase<T> = {
  token?: string;
  url?: string;
  isMetadata?: boolean;
  queryOptions: QueryOptions<OperationVariables, T>;
} & Pick<PayloadApolloInit, 'initHeaders'>;
