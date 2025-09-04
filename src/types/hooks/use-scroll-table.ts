import type { OperationVariables, QueryHookOptions, QueryResult } from '@apollo/client';

export type IUseScrollTablePayload<TData = any, TVariables extends OperationVariables = OperationVariables> = {
  callApi: (options: QueryHookOptions<NoInfer<TData>, NoInfer<TVariables>>) => QueryResult<TData, TVariables>;
  defaultLimit?: number;
  selector?: string;
  nameLimit?: string;
  initVariables?: TVariables;
};

export type IHandleFilter<
  T,
  K extends keyof NonNullable<T> = keyof NonNullable<T>,
> = {
  key: K;
  value?: any;
  operation?: keyof NonNullable<NonNullable<T>[K]>;
  omitFilter?: K[];
};
