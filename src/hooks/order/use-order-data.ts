/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import type { ObjectRecord, RecordGqlOperationSignature } from '@/types/graphql';
import { useCombinedFindManyRecords } from '@/hooks/multiple-objects/use-combined-find-many-records';
import { CoreObjectNameSingular } from '@/types/graphql/object-metadata/core-object-name-singular';
import { gql } from '@apollo/client';
import { useMemo } from 'react';

export const useOrderData = () => {
  const operationSignatures = useMemo<RecordGqlOperationSignature[]>(
    () => [
      {
        objectNameSingular: CoreObjectNameSingular.People,
        variables: {
          limit: 100,
        },
        fields: {
          id: true,
          name: {
            fields: {
              firstName: true,
              lastName: true,
            },
          },
          email: true,
        },
      },
      {
        objectNameSingular: 'product' as CoreObjectNameSingular,
        query: gql`
          query Products($filter: ProductFilterInput) {
            products(filter: $filter) {
              edges {
                node {
                  name
                  price
                  variants {
                    edges {
                      node {
                        name
                        price
                        id
                      }
                    }
                  }
                }
              }
            }
          }
        `,
        variables: {
          limit: 100,
        },
      },
    ],
    [],
  );

  const { result, loading } = useCombinedFindManyRecords({
    operationSignatures,
  });

  const customers = (result?.people as ObjectRecord[]) ?? [];
  const products = (result?.products as ObjectRecord[]) ?? [];

  const getSuggestedProducts = useMemo(() => () => {
    return products.slice(0, 3);
  }, [products]);

  return {
    customers,
    products,
    loading,
    getSuggestedProducts,
  };
};
