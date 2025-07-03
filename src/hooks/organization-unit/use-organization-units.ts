import { GET_ORGANIZATION_UNITS } from '@/services/graphql/organization-unit/queries/find-many-organization-units';
import { useQuery } from '@apollo/client';
import { useState } from 'react';

export type OrganizationUnit = {
  id: string;
  name: string;
  code?: string;
  type?: string;
  description?: string;
  isActive?: boolean;
  position?: number;
  level?: number;
  hierarchyPath?: string;
  parentId?: string;
  childrenCount?: number;
  descendantsCount?: number;
  headCount?: number;
  establishedAt?: Date;
  email?: string;
  additionalEmails?: string[];
  phone?: string;
  phoneCountryCode?: string;
  phoneCallingCode?: string;
  additionalPhones?: string[];
  address?: any;
  website?: string;
  budget?: number;
  createdAt: Date;
  updatedAt: Date;
};

export type OrganizationUnitFilters = {
  name?: string;
  type?: string;
  isActive?: boolean;
  parentId?: string;
};

export type OrganizationUnitsResponse = {
  organizationUnitsList: {
    organizationUnits: OrganizationUnit[];
    total: number;
  };
};

export const useOrganizationUnits = (filters?: OrganizationUnitFilters) => {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(50);

  const { data, loading, error, refetch } = useQuery<OrganizationUnitsResponse>(
    GET_ORGANIZATION_UNITS,
    {
      variables: {
        page,
        limit,
        filters,
      },
      fetchPolicy: 'cache-and-network',
    },
  );

  const organizationUnits = data?.organizationUnitsList?.organizationUnits || [];
  const total = data?.organizationUnitsList?.total || 0;

  return {
    organizationUnits,
    total,
    loading,
    error,
    page,
    limit,
    setPage,
    setLimit,
    refetch,
  };
};
