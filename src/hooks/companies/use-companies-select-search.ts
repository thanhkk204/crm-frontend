'use client';
import type { IOptionSelect } from '@/types/fields';
import { useFindManyRecords } from '@/hooks/object-record/use-find-many-records';
import { useFindOneRecord } from '@/hooks/object-record/use-find-one-record';
import { CoreObjectNameSingular } from '@/types/graphql';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

export type UseCompaniesSelectSearchOptions = {
  pageSize?: number; // default 100 for subsequent pages
  minChars?: number; // default 2
  selectedCompanyId?: string | undefined;
  initialFetch?: boolean; // default true - fetch initial list when no search
  initialLimit?: number; // default 1000 for initial list
  resetKey?: string; // when this changes, reset internal state
};

export const useCompaniesSelectSearch = ({
  pageSize = 100,
  minChars = 2,
  selectedCompanyId,
  initialFetch = true,
  initialLimit = 1000,
  resetKey,
}: UseCompaniesSelectSearchOptions = {}) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [itemsMap, setItemsMap] = useState<Map<string, any>>(() => new Map());
  const [cursor, setCursor] = useState<string | undefined>(undefined);
  const [localLoadingMore, setLocalLoadingMore] = useState(false);

  const isSearching = searchTerm && searchTerm.trim().length >= minChars;

  // Build server filter: only when searching
  const serverFilter = useMemo(() => {
    if (isSearching) {
      return { name: { ilike: `%${searchTerm.trim()}%` } } as any;
    }
    return undefined; // no filter for initial fetch
  }, [isSearching, searchTerm]);

  // Decide effective limit based on search mode vs initial fetch
  const effectiveLimit = isSearching
    ? pageSize
    : initialFetch
      ? initialLimit
      : 0;

  // Main query
  const { data, loading, refetch, fetchMore, objectMetadataItem, pageInfo }
    = useFindManyRecords({
      objectNameSingular: CoreObjectNameSingular.Company,
      filter: serverFilter,
      limit: effectiveLimit || undefined,
      cursorFilter: cursor ? { cursor, cursorDirection: 'after' } : undefined,
      fetchPolicy: 'cache-and-network',
      recordGqlFields: {
        id: true,
        name: true,
        displayName: true,
        legalName: true,
        companyName: true,
      },
    });

  // Extract nodes from current data page robustly (fallback to first key if namePlural not resolved)
  const currentNodes = useMemo(() => {
    if (!data) {
      return [] as any[];
    }
    const pluralKey = objectMetadataItem?.namePlural || Object.keys(data)[0];
    const connection = (pluralKey && (data as any)[pluralKey]) || undefined;
    const edges = connection?.edges || [];
    return edges?.map((e: any) => e?.node).filter(Boolean) as any[];
  }, [data, objectMetadataItem?.namePlural]);

  const hasNextPage = pageInfo?.hasNextPage;
  const endCursor = pageInfo?.endCursor;

  // Reset items when searchTerm changes
  const lastSearchRef = useRef<string>('');
  useEffect(() => {
    const term = (searchTerm || '').trim();
    const didChange = term !== lastSearchRef.current;
    if (!didChange) {
      return;
    }

    lastSearchRef.current = term;

    // Clear items (retain selected if present) and reset cursor
    // eslint-disable-next-line react-hooks-extra/no-direct-set-state-in-use-effect
    setItemsMap((prev) => {
      const next = new Map<string, any>();
      if (selectedCompanyId) {
        const maybe = prev.get(selectedCompanyId);
        if (maybe) {
          next.set(selectedCompanyId, maybe);
        }
      }
      return next;
    });
    // eslint-disable-next-line react-hooks-extra/no-direct-set-state-in-use-effect
    setCursor(undefined);

    // Trigger refetch based on mode
    if (term.length >= minChars) {
      refetch?.({
        filter: { name: { ilike: `%${term}%` } },
        limit: pageSize,
        lastCursor: undefined,
      });
    } else if (initialFetch && effectiveLimit > 0) {
      refetch?.({
        filter: undefined,
        limit: initialLimit,
        lastCursor: undefined,
      });
    }
  }, [
    searchTerm,
    minChars,
    pageSize,
    initialFetch,
    initialLimit,
    refetch,
    selectedCompanyId,
    effectiveLimit,
  ]);

  // Ensure initial fetch happens on mount/open when not searching and items are empty
  useEffect(() => {
    if (
      !isSearching
      && initialFetch
      && (effectiveLimit ?? 0) > 0
      && itemsMap.size === 0
    ) {
      refetch?.({
        filter: undefined,
        limit: initialLimit,
        lastCursor: undefined,
      });
    }
  }, [
    isSearching,
    initialFetch,
    effectiveLimit,
    itemsMap.size,
    initialLimit,
    refetch,
  ]);

  // Reset minimal state when resetKey changes (do not wipe existing options to avoid flicker)
  useEffect(() => {
    if (resetKey === undefined) {
      return;
    }
    // eslint-disable-next-line react-hooks-extra/no-direct-set-state-in-use-effect
    setSearchTerm('');
    // Only refetch initial list if we currently have no items
    if (initialFetch && itemsMap.size === 0) {
      refetch?.({
        filter: undefined,
        limit: initialLimit,
        lastCursor: undefined,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetKey]);

  // Merge current page into items map
  useEffect(() => {
    if (!currentNodes || currentNodes.length === 0) {
      return;
    }
    // eslint-disable-next-line react-hooks-extra/no-direct-set-state-in-use-effect
    setItemsMap((prev) => {
      const next = new Map(prev);
      for (const node of currentNodes) {
        if (node?.id) {
          next.set(node.id, node);
        }
      }
      return next;
    });
  }, [currentNodes]);

  // Load more handler
  const loadMore = useCallback(async () => {
    if (!hasNextPage || !endCursor || localLoadingMore) {
      return;
    }
    setLocalLoadingMore(true);
    try {
      await fetchMore?.({
        variables: {
          lastCursor: endCursor,
          limit: isSearching ? pageSize : initialLimit,
          filter: serverFilter,
        },
        updateQuery: (prev, { fetchMoreResult }) => fetchMoreResult ?? prev,
      });
      setCursor(endCursor);
    } finally {
      setLocalLoadingMore(false);
    }
  }, [
    hasNextPage,
    endCursor,
    localLoadingMore,
    fetchMore,
    pageSize,
    serverFilter,
    isSearching,
    initialLimit,
  ]);

  // Hydrate selected company if not present
  const selectedPresent = selectedCompanyId
    ? itemsMap.has(selectedCompanyId)
    : true;
  const { record: selectedCompanyRecord } = useFindOneRecord<any>({
    objectNameSingular: CoreObjectNameSingular.Company,
    objectRecordId: selectedCompanyId,
    skip: !selectedCompanyId || selectedPresent,
  });

  useEffect(() => {
    if (selectedCompanyRecord?.id && selectedCompanyRecord?.name) {
      // eslint-disable-next-line react-hooks-extra/no-direct-set-state-in-use-effect
      setItemsMap((prev) => {
        if (prev.has(selectedCompanyRecord.id)) {
          return prev;
        }
        const next = new Map(prev);
        next.set(selectedCompanyRecord.id, selectedCompanyRecord);
        return next;
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCompanyRecord?.id, selectedCompanyRecord?.name]);

  // Build options list
  const options: IOptionSelect[] = useMemo(() => {
    return Array.from(itemsMap.values())
      .map((company: any) => {
        const label
          = company?.name
            ?? company?.displayName
            ?? company?.legalName
            ?? company?.companyName
            ?? company?.fullName
            ?? company?.title;
        return label && company?.id
          ? { value: company.id, label, originValue: company }
          : undefined;
      })
      .filter(Boolean) as IOptionSelect[];
  }, [itemsMap]);

  const reset = useCallback(() => {
    setSearchTerm('');
    setItemsMap(new Map());
    setCursor(undefined);
  }, []);

  // API exposed to SelectField
  return {
    options,
    loading,
    loadingMore: localLoadingMore,
    hasNextPage: !!hasNextPage,
    setSearchTerm,
    loadMore,
    reset,
  };
};
