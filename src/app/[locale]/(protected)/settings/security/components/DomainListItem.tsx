import type { DomainListItemProps } from '../types';
import { Button } from '@/components/shadcn-ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/shadcn-ui/dropdown-menu';
import { Mail } from 'lucide-react';
import React, { useCallback } from 'react';
import { FiMoreVertical, FiTrash2 } from 'react-icons/fi';
import { DomainStatus } from '../types';
import { StatusBadge } from './StatusBadge';

/**
 * DomainListItem component for displaying individual approved domain information
 * Includes domain details, status badge, and action menu
 *
 * @param domain - The domain object to display
 * @param onDelete - Callback function when delete action is triggered
 */
export const DomainListItem: React.FC<DomainListItemProps> = ({
  domain,
  onDelete,
}) => {
  /**
   * Handles the delete action with proper event handling
   */
  const handleDeleteClick = useCallback(() => {
    onDelete(domain);
  }, [domain, onDelete]);

  /**
   * Determines the status based on domain validation
   */
  const getStatus = (): DomainStatus => {
    return domain.isValidated ? DomainStatus.ACTIVE : DomainStatus.PENDING;
  };

  /**
   * Formats the creation date for display
   */
  const formatDate = (dateString: string): string => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString();
    } catch (error) {
      console.error('Error parsing date:', error);
      return dateString; // Fallback to original string if parsing fails
    }
  };

  return (
    <div className="flex items-center justify-between py-3 px-4 border border-gray-200 rounded-md">
      <div className="flex items-center gap-3">
        <Mail
          className="h-4 w-4 text-gray-400"
          aria-hidden="true"
        />
        <div>
          <div className="text-sm font-medium text-gray-900">
            {domain.domain}
          </div>
          <div className="text-xs text-gray-500">
            {formatDate(domain.createdAt)}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <StatusBadge status={getStatus()} />

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0"
              aria-label={`Actions for ${domain.domain}`}
            >
              <FiMoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem
              className="text-red-600 focus:text-red-600 flex items-center gap-1 cursor-pointer"
              onClick={handleDeleteClick}
            >
              <FiTrash2 className="h-4 w-4 mr-2" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
};

export default DomainListItem;
