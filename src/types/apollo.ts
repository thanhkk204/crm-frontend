import type {
  DefaultContext,
  MutationOptions,
  OperationVariables,
  QueryOptions,
} from '@apollo/client';

export type PayloadApolloInit = {
  url: string;
  token?: string;
  initHeaders?: HeadersInit;
};

export type IApolloBase<T> = {
  url?: string;
  isMetadata?: boolean;
  queryOptions: QueryOptions<OperationVariables, T>;
} & Pick<PayloadApolloInit, 'initHeaders' | 'token'>;

export type IApolloBaseMutate<
  T,
  TV extends OperationVariables = OperationVariables,
  TContext extends Record<string, any> = DefaultContext,
> = Omit<IApolloBase<T>, 'queryOptions'> & {
  mutateOptions: MutationOptions<T, TV, TContext>;
};
