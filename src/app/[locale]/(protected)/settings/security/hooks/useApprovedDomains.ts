import type { UseApprovedDomainsReturn } from '../types';
import type { ApprovedAccessDomain } from '@/generated/graphql';
import { useCallback, useEffect, useState } from 'react';
import { toast } from 'sonner';
import {
  useCreateApprovedAccessDomainMutation,
  useDeleteApprovedAccessDomainMutation,
  useGetApprovedAccessDomainsQuery,
} from '@/generated/graphql';
import { createApprovedDomainsService } from '../services/approvedDomainsService';

/**
 * Custom hook for managing approved domains
 * Handles fetching, deleting, and state management for approved domains
 *
 * @returns Object containing domains data, loading state, and domain operations
 */
export const useApprovedDomains = (): UseApprovedDomainsReturn => {
  const [domains, setDomains] = useState<ApprovedAccessDomain[]>([]);
  const [error, setError] = useState<Error | null>(null);

  // GraphQL hooks
  const [deleteApprovedAccessDomainMutation]
    = useDeleteApprovedAccessDomainMutation();
  const [createApprovedAccessDomainMutation]
    = useCreateApprovedAccessDomainMutation();

  const {
    loading,
    refetch,
    error: queryError,
  } = useGetApprovedAccessDomainsQuery({
    fetchPolicy: 'network-only',
    onCompleted: (data) => {
      setDomains(data?.getApprovedAccessDomains ?? []);
      setError(null);
    },
    onError: (error: Error) => {
      console.error('Error fetching approved domains:', error);
      setError(error);
      toast.error(error.message);
    },
  });

  // Create service instance
  const domainsService = createApprovedDomainsService(
    deleteApprovedAccessDomainMutation,
    createApprovedAccessDomainMutation,
  );

  /**
   * Deletes a domain by ID and updates local state
   * @param domainId - The ID of the domain to delete
   */
  const deleteDomain = useCallback(
    async (domainId: string): Promise<void> => {
      try {
        await domainsService.deleteDomain(domainId);

        // Update local state optimistically
        setDomains(prevDomains =>
          prevDomains.filter(domain => domain.id !== domainId),
        );

        setError(null);
      } catch (error) {
        console.error('Error in deleteDomain hook:', error);
        setError(
          error instanceof Error ? error : new Error('Unknown error occurred'),
        );

        // Optionally refetch to ensure consistency
        refetch();
      }
    },
    [domainsService, refetch],
  );

  /**
   * Refreshes the domains list by refetching from the server
   */
  const refreshDomains = useCallback(() => {
    refetch();
  }, [refetch]);

  // Update error state when query error changes
  useEffect(() => {
    if (queryError) {
      // eslint-disable-next-line react-hooks-extra/no-direct-set-state-in-use-effect
      setError(queryError);
    }
  }, [queryError]);

  return {
    domains,
    loading,
    error,
    deleteDomain,
    refreshDomains,
  };
};
