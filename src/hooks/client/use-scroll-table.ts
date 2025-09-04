'use client';
import type { PageInfo } from '@/generated/graphql';
import type { IHandleFilter, IUseScrollTablePayload } from '@/types/hooks/use-scroll-table';
import type { OperationVariables } from '@apollo/client';
import { builderFilter } from '@/helpers/filter/builder-filter';
import { getFirstValue, updateQueryData } from '@/utils/clients/functions';
import { omit } from 'lodash-es';
import { useCallback, useMemo, useState } from 'react';
import { useThrottledScroll } from './use-throttled-scroll';

export const useScrollTable = <TData = any, TVariables extends OperationVariables = OperationVariables>({
  callApi,
  defaultLimit,
  selector = '.wapper_table_empty > div',
  nameLimit = 'limit',
}: IUseScrollTablePayload<TData, TVariables>) => {
  const [configSearch, setConfigSearch] = useState<any>({});
  const { data, fetchMore, refetch, variables, ...props } = callApi({
    variables: {
      [nameLimit]: defaultLimit,
    } as any,
    returnPartialData: true,
  });
  const { value: currentData } = getFirstValue(data ?? {});
  const pageInfo = (currentData as any)?.pageInfo as PageInfo;

  const handleScroll = useCallback(() => {
    if (!pageInfo?.hasNextPage) {
      return;
    }
    const endCursor = pageInfo?.endCursor;
    fetchMore({
      variables: {
        ...variables,
        lastCursor: endCursor,
      },
      updateQuery: (prev: any, { fetchMoreResult }: any) => {
        return updateQueryData(prev, fetchMoreResult);
      },
    });
  }, [pageInfo?.endCursor, pageInfo?.hasNextPage, variables, fetchMore]);

  const handleFilter = useCallback(<K extends keyof NonNullable<TVariables['filter']>>(
    { key, operation, value }: IHandleFilter<NonNullable<TVariables['filter']>, K>,
  ) => {
    setConfigSearch((prev: any) => ({ ...(prev), [key]: value }));
    const currentFilter = omit(variables?.filter ?? {}, key, 'lastCursor');
    refetch({
      ...variables,
      filter: {
        ...currentFilter,
        ...(builderFilter({
          key,
          operation,
          value,
        })),
      },
    } as any);
    const elem = document?.querySelector(selector);
    elem?.scrollTo({
      top: 0,
    });
  }, [refetch, selector, variables]);

  const handleScrollBottom = useThrottledScroll({
    onScrollAction: handleScroll,
    delay: 500,
  });

  return useMemo(() => {
    return {
      configSearch,
      setConfigSearch,
      result: (currentData as any)?.edges ?? [],
      handleScrollBottom,
      handleFilter,
      refetch,
      ...props,
    };
  }, [configSearch, setConfigSearch, props, handleScrollBottom, currentData, handleFilter, refetch]);
};
