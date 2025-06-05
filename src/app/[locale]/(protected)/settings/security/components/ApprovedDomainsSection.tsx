import type { ApprovedDomainsSectionProps } from '../types';
import { Button } from '@/components/shadcn-ui/button';
import React, { useCallback, useMemo } from 'react';
import { FaPlus } from 'react-icons/fa6';
import { DomainListItem } from './DomainListItem';

/**
 * ApprovedDomainsSection component for managing approved domains
 * Displays list of domains with add functionality and loading states
 *
 * @param domains - Array of approved domains to display
 * @param loading - Whether domains are currently being loaded
 * @param onDeleteDomain - Callback function when a domain is deleted
 * @param onAddDomain - Callback function when add domain button is clicked
 */
export const ApprovedDomainsSection: React.FC<ApprovedDomainsSectionProps> = ({
  domains,
  loading,
  onDeleteDomain,
  onAddDomain,
}) => {
  /**
   * Handles add domain button click
   */
  const handleAddDomain = useCallback(() => {
    onAddDomain();
  }, [onAddDomain]);

  /**
   * Memoized domain list to prevent unnecessary re-renders
   */
  const domainList = useMemo(() => {
    if (loading) {
      return (
        <div className="flex items-center justify-center py-8">
          <div className="text-sm text-gray-500">Loading domains...</div>
        </div>
      );
    }

    if (domains.length === 0) {
      return (
        <div className="flex items-center justify-center py-8">
          <div className="text-center">
            <div className="text-sm text-gray-500 mb-2">No approved domains yet</div>
            <div className="text-xs text-gray-400">
              Add a domain to allow users with email addresses at that domain to sign up
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="space-y-2">
        {domains.map(domain => (
          <DomainListItem
            key={domain.id}
            domain={domain}
            onDelete={onDeleteDomain}
          />
        ))}
      </div>
    );
  }, [domains, loading, onDeleteDomain]);

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-medium text-gray-900">
        Approved Domains
      </h2>

      <p className="text-sm text-gray-500">
        Anyone with an email address at these domains is allowed to sign up for this workspace.
      </p>

      {/* Domain List */}
      {domainList}

      {/* Add Domain Button */}
      <Button
        variant="outline"
        className="w-full justify-start text-gray-600 hover:text-gray-900"
        onClick={handleAddDomain}
        disabled={loading}
        aria-label="Add Approved Access Domain"
      >
        <FaPlus className="h-4 w-4 mr-2" aria-hidden="true" />
        Add Approved Access Domain
      </Button>
    </div>
  );
};

export default ApprovedDomainsSection;
