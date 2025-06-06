import type { StatusBadgeProps } from '../types';
import { Badge } from '@/components/shadcn-ui/badge';
import React from 'react';
import { FaClock } from 'react-icons/fa6';
import { FiAlertCircle, FiCheckCircle } from 'react-icons/fi';
import { DomainStatus } from '../types';

/**
 * StatusBadge component for displaying domain status with appropriate styling and icons
 * Provides consistent visual representation of domain states across the application
 *
 * @param status - The status to display
 * @param className - Additional CSS classes to apply
 */
export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  className = '',
}) => {
  const getStatusConfig = (status: DomainStatus) => {
    switch (status) {
      case DomainStatus.ACTIVE:
        return {
          className: 'bg-green-50 text-green-700 hover:bg-green-50 hover:text-green-700 flex items-center gap-1',
          icon: <FiCheckCircle className="h-3 w-3" />,
          label: 'Active',
        };
      case DomainStatus.INACTIVE:
        return {
          className: 'text-gray-500 flex items-center gap-1',
          variant: 'outline' as const,
          icon: <FaClock className="h-3 w-3" />,
          label: 'Inactive',
        };
      case DomainStatus.PENDING:
        return {
          className: 'bg-orange-50 text-orange-700 hover:bg-orange-50 hover:text-orange-700 flex items-center gap-1',
          icon: <FaClock className="h-3 w-3" />,
          label: 'Pending',
        };
      case DomainStatus.ERROR:
        return {
          className: 'bg-red-50 text-red-700 hover:bg-red-50 hover:text-red-700 flex items-center gap-1',
          icon: <FiAlertCircle className="h-3 w-3" />,
          label: 'Error',
        };
      default:
        return {
          className: 'text-gray-500 flex items-center gap-1',
          variant: 'outline' as const,
          icon: <FiAlertCircle className="h-3 w-3" />,
          label: 'Unknown',
        };
    }
  };

  const config = getStatusConfig(status);
  const combinedClassName = `${config.className} ${className}`.trim();

  return (
    <Badge
      variant={config.variant}
      className={combinedClassName}
    >
      {config.icon}
      {config.label}
    </Badge>
  );
};

export default StatusBadge;
