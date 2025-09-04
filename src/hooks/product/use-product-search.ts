'use client';

import type { ObjectRecord } from '@/types/graphql';
import { useFindManyProductLazyQuery } from '@/generated/graphql';
import { useInputDebounced } from '@/hooks/client/use-input-debounced';
import { useCallback, useMemo, useState } from 'react';

export const useProductSearch = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const [searchProducts, { data: searchData, loading: searchLoading }]
    = useFindManyProductLazyQuery();

  // Debounced search với delay 300ms
  const { handleChange: handleSearchChange } = useInputDebounced({
    onValueChange: useCallback(async (value: string) => {
      if (value.trim().length > 0) {
        setIsSearching(true);
        try {
          await searchProducts({
            variables: {
              productFilterInput: {
                name: {
                  ilike: `%${value.trim()}%`,
                },
              },
            },
          });
        } finally {
          setIsSearching(false);
        }
      }
    }, [searchProducts]),
    value: searchTerm,
    timer: 300,
  });

  const searchResults = useMemo(() => {
    return (searchData?._findManyProduct as ObjectRecord[]) ?? [];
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
