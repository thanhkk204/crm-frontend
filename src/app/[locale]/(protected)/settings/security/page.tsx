'use client';

// Types
import type { ApprovedAccessDomain } from '@/generated/graphql';
import { useRouter } from 'next/navigation';
import { useCallback } from 'react';

import { DeleteConfirmationModal } from '@/components/modal/actions/delete-confirmation-modal';
import { routerPath } from '@/configs/router-path';
import { ApprovedDomainsSection } from './components/ApprovedDomainsSection';

import { AuthenticationSection } from './components/AuthenticationSection';
// Components
import { SSOSection } from './components/SSOSection';
// Hooks
import { useApprovedDomains } from './hooks/useApprovedDomains';

import { useDeleteDomainModal } from './hooks/useDeleteDomainModal';
import { useSSOSettings } from './hooks/useSSOSettings';

/**
 * SecuritySettings component - Main page for managing workspace security settings
 *
 * This component has been refactored to follow React best practices:
 * - Separated concerns using custom hooks
 * - Extracted business logic into service functions
 * - Decomposed into smaller, focused components
 * - Improved TypeScript typing throughout
 * - Added proper error handling and loading states
 * - Enhanced accessibility and performance optimizations
 */
export default function SecuritySettings() {
  const router = useRouter();

  // Custom hooks for separated concerns
  const { ssoActive, setSsoActive } = useSSOSettings();
  const { domains, loading, error, deleteDomain, refreshDomains }
    = useApprovedDomains();

  const {
    isDeleteModalOpen,
    domainToDelete,
    openDeleteModal,
    closeDeleteModal,
    confirmDelete,
  } = useDeleteDomainModal(deleteDomain);

  /**
   * Handles navigation to add domain page
   * Memoized to prevent unnecessary re-renders
   */
  const handleAddDomain = useCallback(() => {
    router.push(routerPath.settingsSecurityAddDomain);
  }, [router]);

  /**
   * Handles SSO toggle with proper event handling
   * Memoized to prevent unnecessary re-renders
   */
  const handleSSOToggle = useCallback(
    (active: boolean) => {
      setSsoActive(active);
    },
    [setSsoActive],
  );

  /**
   * Handles domain deletion with proper error handling
   * Memoized to prevent unnecessary re-renders
   */
  const handleDeleteDomain = useCallback(
    (domain: ApprovedAccessDomain) => {
      openDeleteModal(domain);
    },
    [openDeleteModal],
  );

  // Error boundary - display error state if something goes wrong
  if (error) {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <div className="text-center py-8">
          <h1 className="text-2xl font-semibold text-gray-900 mb-4">
            Security
          </h1>
          <div className="text-red-600 mb-4">
            Error loading security settings:
            {' '}
            {error.message}
          </div>
          <button
            type="button"
            onClick={refreshDomains}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-8">
      <h1 className="text-2xl font-semibold text-gray-900">Security</h1>

      {/* SSO Section */}
      <SSOSection ssoActive={ssoActive} onSSOToggle={handleSSOToggle} />

      {/* Approved Domains Section */}
      <ApprovedDomainsSection
        domains={domains}
        loading={loading}
        onDeleteDomain={handleDeleteDomain}
        onAddDomain={handleAddDomain}
      />

      {/* Authentication Section */}
      <AuthenticationSection />

      {/* Delete Confirmation Modal */}
      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={closeDeleteModal}
        onConfirm={confirmDelete}
        title="Delete Domain"
        description="Are you sure you want to delete this domain? This action cannot be undone and will remove access for all users with email addresses at"
        itemName={domainToDelete?.domain}
      />
    </div>
  );
}
