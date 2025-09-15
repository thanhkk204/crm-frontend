import type {
  ApprovedAccessDomain,
  useCreateApprovedAccessDomainMutation,
  useDeleteApprovedAccessDomainMutation,
} from '@/generated/graphql';
import type { ApprovedDomainsService, SecuritySettingsError } from '../types';

import { toast } from 'sonner';

/**
 * Service class for handling approved domains API operations
 * Centralizes all domain-related API calls and error handling
 */
export class ApprovedDomainsServiceImpl implements ApprovedDomainsService {
  private deleteApprovedAccessDomainMutation: ReturnType<
    typeof useDeleteApprovedAccessDomainMutation
  >[0];

  private createApprovedAccessDomainMutation: ReturnType<
    typeof useCreateApprovedAccessDomainMutation
  >[0];

  constructor(
    deleteApprovedAccessDomainMutation: ReturnType<
      typeof useDeleteApprovedAccessDomainMutation
    >[0],
    createApprovedAccessDomainMutation: ReturnType<
      typeof useCreateApprovedAccessDomainMutation
    >[0],
  ) {
    this.deleteApprovedAccessDomainMutation
      = deleteApprovedAccessDomainMutation;
    this.createApprovedAccessDomainMutation
      = createApprovedAccessDomainMutation;
  }

  /**
   * Fetches all approved domains
   * Note: This method is primarily used through the useGetApprovedAccessDomainsQuery hook
   */
  async getApprovedDomains(): Promise<ApprovedAccessDomain[]> {
    // This method would typically be implemented with a direct API call
    // For now, it's handled by the useGetApprovedAccessDomainsQuery hook
    throw new Error(
      'Use useGetApprovedAccessDomainsQuery hook for fetching domains',
    );
  }

  /**
   * Deletes an approved domain by ID
   * @param domainId - The ID of the domain to delete
   * @returns Promise that resolves when deletion is complete
   * @throws Error if deletion fails
   */
  async deleteDomain(domainId: string): Promise<void> {
    try {
      const result = await this.deleteApprovedAccessDomainMutation({
        variables: {
          input: {
            id: domainId,
          },
        },
      });

      if (result.errors) {
        const errorMessage
          = result.errors[0]?.message || 'Error deleting approved access domain';
        toast.error(errorMessage);
        throw new Error(errorMessage);
      }

      toast.success('Domain deleted successfully');
    } catch (error) {
      const errorMessage
        = error instanceof Error
          ? error.message
          : 'Error deleting approved access domain';
      console.error('Delete domain error:', error);
      toast.error(errorMessage);
      throw error;
    }
  }

  /**
   * Creates a new approved domain
   * @param domain - The domain name
   * @param email - The email address for verification
   * @returns Promise that resolves to the created domain
   * @throws Error if creation fails
   */
  async createDomain(
    domain: string,
    email: string,
  ): Promise<ApprovedAccessDomain> {
    try {
      const result = await this.createApprovedAccessDomainMutation({
        variables: {
          input: {
            domain,
            email,
          },
        },
      });

      if (result.errors) {
        const errorMessage
          = result.errors[0]?.message || 'Error creating approved access domain';
        toast.error(errorMessage);
        throw new Error(errorMessage);
      }

      if (!result.data?.createApprovedAccessDomain) {
        throw new Error('No data returned from create domain mutation');
      }

      toast.success('Domain created successfully');
      return result.data.createApprovedAccessDomain;
    } catch (error) {
      const errorMessage
        = error instanceof Error
          ? error.message
          : 'Error creating approved access domain';
      console.error('Create domain error:', error);
      toast.error(errorMessage);
      throw error;
    }
  }
}

/**
 * Factory function to create an instance of the approved domains service
 * This allows for easy dependency injection and testing
 */
export const createApprovedDomainsService = (
  deleteApprovedAccessDomainMutation: ReturnType<
    typeof useDeleteApprovedAccessDomainMutation
  >[0],
  createApprovedAccessDomainMutation: ReturnType<
    typeof useCreateApprovedAccessDomainMutation
  >[0],
): ApprovedDomainsService => {
  return new ApprovedDomainsServiceImpl(
    deleteApprovedAccessDomainMutation,
    createApprovedAccessDomainMutation,
  );
};

/**
 * Utility function to handle GraphQL errors consistently
 */
export const handleGraphQLError = (error: any): SecuritySettingsError => {
  if (error?.graphQLErrors?.length > 0) {
    return {
      message: error.graphQLErrors[0].message,
      code: error.graphQLErrors[0].extensions?.code,
      field: error.graphQLErrors[0].extensions?.field,
    };
  }

  if (error?.networkError) {
    return {
      message: 'Network error occurred. Please check your connection.',
      code: 'NETWORK_ERROR',
    };
  }

  return {
    message: error?.message || 'An unexpected error occurred',
    code: 'UNKNOWN_ERROR',
  };
};
