import type { UseDeleteDomainModalReturn } from '../types';
import type { ApprovedAccessDomain } from '@/generated/graphql';
import { useCallback, useState } from 'react';

/**
 * Custom hook for managing delete domain modal state and operations
 * Handles modal visibility, domain selection, and confirmation logic
 *
 * @param deleteDomainFn - Function to call when domain deletion is confirmed
 * @returns Object containing modal state and control functions
 */
export const useDeleteDomainModal = (
  deleteDomainFn: (domainId: string) => Promise<void>,
): UseDeleteDomainModalReturn => {
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [domainToDelete, setDomainToDelete]
    = useState<ApprovedAccessDomain | null>(null);

  /**
   * Opens the delete modal for a specific domain
   * @param domain - The domain to be deleted
   */
  const openDeleteModal = useCallback((domain: ApprovedAccessDomain) => {
    setDomainToDelete(domain);
    setIsDeleteModalOpen(true);
  }, []);

  /**
   * Closes the delete modal and resets the selected domain
   */
  const closeDeleteModal = useCallback(() => {
    setIsDeleteModalOpen(false);
    setDomainToDelete(null);
  }, []);

  /**
   * Confirms the deletion of the selected domain
   * Calls the provided delete function and closes the modal
   */
  const confirmDelete = useCallback(async () => {
    if (domainToDelete) {
      try {
        await deleteDomainFn(domainToDelete.id);
        closeDeleteModal();
      } catch (error) {
        // Error handling is done in the deleteDomainFn
        // Modal stays open to allow retry
        console.error('Error confirming domain deletion:', error);
      }
    }
  }, [domainToDelete, deleteDomainFn, closeDeleteModal]);

  return {
    isDeleteModalOpen,
    domainToDelete,
    openDeleteModal,
    closeDeleteModal,
    confirmDelete,
  };
};
