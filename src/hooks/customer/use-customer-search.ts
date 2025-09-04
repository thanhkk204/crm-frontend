'use client';

import type { ObjectRecord } from '@/types/graphql';
import { useGetCustomersWithTiersAndBehaviorsLazyQuery } from '@/generated/graphql';
import { useInputDebounced } from '@/hooks/client/use-input-debounced';
import { useCallback, useMemo, useState } from 'react';

export const useCustomerSearch = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const [searchCustomers, { data: searchData, loading: searchLoading }]
    = useGetCustomersWithTiersAndBehaviorsLazyQuery();

  // Debounced search với delay 300ms
  const { handleChange: handleSearchChange } = useInputDebounced({
    onValueChange: useCallback(async (value: string) => {
      if (value.trim().length > 0) {
        setIsSearching(true);
        try {
          await searchCustomers({
            variables: {
              filter: {
                search: value.trim(),
                first: 20, // Giới hạn 20 kết quả search
              },
            },
          });
        } finally {
          setIsSearching(false);
        }
      }
    }, [searchCustomers]),
    value: searchTerm,
    timer: 300,
  });

  const searchResults = useMemo(() => {
    return (searchData?.getCustomersWithTiersAndBehaviors?.edges?.map(
      edge => edge.node,
    ) as ObjectRecord[]) ?? [];
  }, [searchData]);

  const handleSearchTermChange = useCallback((value: string) => {
    setSearchTerm(value);
    handleSearchChange(value);
  }, [handleSearchChange]);

  const clearSearch = useCallback(() => {
    setSearchTerm('');
  }, []);

  return {
    searchTerm,
    searchResults,
    isSearching: isSearching || searchLoading,
    handleSearchTermChange,
    clearSearch,
    hasSearchTerm: searchTerm.trim().length > 0,
  };
};
