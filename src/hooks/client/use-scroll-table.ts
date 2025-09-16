'use client';
import type { OperationVariables } from '@apollo/client';
import type { PageInfo } from '@/generated/graphql';
import type { IHandleFilter, IUseScrollTablePayload } from '@/types/hooks/use-scroll-table';
import { omit } from 'lodash-es';
import { useCallback, useMemo, useState } from 'react';
import { builderFilter } from '@/helpers/filter/builder-filter';
import { getFirstValue, updateQueryData } from '@/utils/clients/functions';
import { useThrottledScroll } from './use-throttled-scroll';

export const useScrollTable = <TData = any, TVariables extends OperationVariables = OperationVariables>({
  callApi,
  defaultLimit,
  selector = '.wapper_table_empty > div',
  nameLimit = 'limit',
  initVariables,
}: IUseScrollTablePayload<TData, TVariables>) => {
  const [configSearch, setConfigSearch] = useState<any>({});
  const { data, fetchMore, refetch, variables, ...props } = callApi({
    variables: {
      ...(initVariables ?? {}),
      [nameLimit]: defaultLimit,
    } as any,
    returnPartialData: true,
  });
  const { value: currentData } = getFirstValue(data ?? {});
  const pageInfo = (currentData as any)?.pageInfo as PageInfo;

  const handleResetTop = useCallback(() => {
    const elem = document?.querySelector(selector);
    elem?.scrollTo({
      top: 0,
    });
  }, [selector]);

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
    { key, operation, value, omitFilter }: IHandleFilter<NonNullable<TVariables['filter']>, K>,
  ) => {
    setConfigSearch((prev: any) => ({ ...(prev), [key]: value }));
    const currentFilter = omit(variables?.filter ?? {}, key, 'lastCursor', ...(omitFilter ?? []));
    refetch({
      ...variables,
      filter: operation ? {
        ...currentFilter,
        ...(builderFilter({
          key,
          operation,
          value,
        })),
      } : {
        ...currentFilter,
        [key]: value,
      },
    } as any);
    handleResetTop();
  }, [refetch, handleResetTop, variables]);

  const handleFilters = useCallback(<K extends keyof NonNullable<TVariables['filter']>>(arrFilter: IHandleFilter<NonNullable<TVariables['filter']>, K>[]) => {
    let currentFilter = variables?.filter ?? {};
    let newBuilderFilter = {};
    const objFilter = (arrFilter ?? [])?.reduce((total, current) => {
      const key = current?.key;
      if (!key) {
        return total;
      }
      currentFilter = omit(variables?.filter ?? {}, key, 'lastCursor');
      newBuilderFilter = {
        ...newBuilderFilter,
        ...builderFilter({
          key,
          operation: current?.operation,
          value: current?.value,
        }),
      };
      return { ...total, [key]: current?.value };
    }, {});
    setConfigSearch((prev: any) => ({ ...(prev), ...(objFilter) }));
    refetch({
      ...variables,
      filter: {
        ...currentFilter,
        ...newBuilderFilter,
      },
    } as any);
    handleResetTop();
  }, [refetch, handleResetTop, variables]);

  const handleRefetch = useCallback(() => {
    refetch();
    handleResetTop();
  }, [handleResetTop, refetch]);

  const handleScrollBottom = useThrottledScroll({
    onScrollAction: handleScroll,
    delay: 500,
  });

  return useMemo(() => {
    return {
      configSearch,
      setConfigSearch,
      result: ((currentData as any)?.edges ?? []),
      handleScrollBottom,
      handleFilter,
      refetch,
      handleRefetch,
      handleFilters,
      ...props,
    };
  }, [configSearch, setConfigSearch, props, handleScrollBottom, currentData, handleFilter, refetch, handleRefetch, handleFilters]);
};
