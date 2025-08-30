import { useFindManyRecords } from '@/hooks/object-record/use-find-many-records';
import { CoreObjectNameSingular } from '@/types/graphql';

export const useCustomersList = () => {
  const {
    data,
    loading,
    error,
    refetch,
    objectMetadataItem,
    totalCount,
    hasNextPage,
    ...other
  } = useFindManyRecords({
    objectNameSingular: CoreObjectNameSingular.Person,
  });

  // Extract customers from data
  const customers
    = data?.[objectMetadataItem?.namePlural || 'people']?.edges?.map(
      edge => edge.node,
    ) || [];

  return {
    customers,
    loading,
    error,
    refetch,
    totalCount,
    hasNextPage,
    objectMetadataItem,
    ...other,
  };
};
