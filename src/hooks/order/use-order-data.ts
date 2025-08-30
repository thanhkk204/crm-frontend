/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import type {
  ObjectRecord,
  RecordGqlOperationSignature,
} from '@/types/graphql';
import type { CoreObjectNameSingular } from '@/types/graphql/object-metadata/core-object-name-singular';
import { useGetCustomersWithTiersAndBehaviorsQuery } from '@/generated/graphql';
import { useCombinedFindManyRecords } from '@/hooks/multiple-objects/use-combined-find-many-records';
import { gql } from '@apollo/client';
import { useMemo } from 'react';

export const useOrderData = () => {
  const { data: customerData, loading: customerLoading }
    = useGetCustomersWithTiersAndBehaviorsQuery({
      variables: {
        filter: {
          first: 60,
        },
      },
    });

  const operationSignatures = useMemo<RecordGqlOperationSignature[]>(
    () => [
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

  const { result, loading: productLoading } = useCombinedFindManyRecords({
    operationSignatures,
  });

  const customers
    = (customerData?.getCustomersWithTiersAndBehaviors?.edges?.map(
      edge => edge.node,
    ) as ObjectRecord[]) ?? [];
  const products = (result?.products as ObjectRecord[]) ?? [];

  const getSuggestedProducts = useMemo(
    () => () => {
      return products.slice(0, 3);
    },
    [products],
  );

  return {
    customers,
    products,
    loading: customerLoading || productLoading,
    getSuggestedProducts,
  };
};
