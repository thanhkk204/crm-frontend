'use client';

import { useFindManyRecords } from '@/hooks/object-record/use-find-many-records';
import { CoreObjectNameSingular } from '@/types/graphql';

export type CompanyOption = {
  value: string;
  label: string;
  company: any;
};

export const useCompaniesList = () => {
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
    objectNameSingular: CoreObjectNameSingular.Company,
    limit: 1000, // Increased default limit as requested
  });

  // Extract companies from data and transform to dropdown options
  const companies
    = data?.[objectMetadataItem?.namePlural || 'companies']?.edges?.map(
      edge => edge.node,
    ) || [];

  const companyOptions: CompanyOption[] = companies
    .filter((company: any) => Boolean(company?.id && company?.name))
    .map((company: any) => ({
      value: company.id,
      label: company.name,
      company,
    }));

  return {
    companies,
    companyOptions,
    loading,
    error,
    refetch,
    totalCount,
    hasNextPage,
    objectMetadataItem,
    ...other,
  };
};
