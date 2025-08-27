import { FIND_MANY_PRODUCTS } from '@/services/graphql/products/queries/find-many-product';
import { useLazyQuery } from '@apollo/client';
import { useEffect, useState } from 'react';

type ProductOption = {
  label: string;
  value: string;
};

export const useProductsSelectSearch = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');
  const [productOptions, setProductOptions] = useState<ProductOption[]>([]);

  const [findProducts, { loading, data }] = useLazyQuery(FIND_MANY_PRODUCTS);

  // Debounce search term
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Fetch products when debounced search term changes
  useEffect(() => {
    if (debouncedSearchTerm.length >= 2) {
      findProducts({
        variables: {
          productFilterInput: {
            name: {
              contains: debouncedSearchTerm,
              mode: 'insensitive',
            },
          },
        },
      });
    } else if (debouncedSearchTerm === '') {
      // Load initial products when no search term
      findProducts({
        variables: {
          productFilterInput: {},
        },
      });
    }
  }, [debouncedSearchTerm, findProducts]);

  // Transform data to options
  useEffect(() => {
    if (data?._findManyProduct) {
      const options = (data._findManyProduct ?? []).map((product: any) => ({
        label: product.name,
        value: product.id,
      }));
      setProductOptions(options);
    }
  }, [data]);

  // Load initial products on mount
  useEffect(() => {
    findProducts({
      variables: {
        productFilterInput: {},
      },
    });
  }, [findProducts]);

  return {
    searchTerm,
    setSearchTerm,
    productOptions,
    loading,
  };
};
