/* eslint-disable style/indent */
'use client';

import type { CustomerDisplayData } from '@/hooks/customers/use-customer-data';
import {
  generateInitials,
  getBehaviorColor,
  getStatusColor,
  getTierColor,
} from './utils/customer-helpers';

type CustomerHeaderProps = {
  customer: CustomerDisplayData;
  onEdit?: (customer: CustomerDisplayData) => void;
  onDelete?: (customer: CustomerDisplayData) => void;
  onCall?: (customer: CustomerDisplayData) => void;
  onEmail?: (customer: CustomerDisplayData) => void;
  onSchedule?: (customer: CustomerDisplayData) => void;
};

export default function CustomerHeader({
  customer,
}: CustomerHeaderProps) {
  const initials = generateInitials(customer.fullName);

  return (
    <div className="flex items-center space-x-4 mb-6 pb-6 border-b">
      {/* Avatar */}
      <div
        className={`w-16 h-16 rounded-full flex items-center justify-center text-white text-xl font-medium ${customer.currentBehavior?.isActive ? 'bg-green-600' : 'bg-gray-600'
          }`}
      >
        {initials}
      </div>

      {/* Customer Info */}
      <div className="flex-1">
        <h4 className="text-xl font-semibold">{customer.fullName}</h4>
        <p className="text-gray-600">
          {customer.jobTitle || ''}
          {' '}
          {customer.companyName ? `tại ${customer.companyName}` : ''}
        </p>

        {/* Badges */}
        <div className="flex items-center space-x-3 mt-2">
          <span
            className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(
              customer.currentBehavior?.isActive,
            )}`}
          >
            {customer.currentBehavior?.isActive ? 'Hoạt động' : 'Không hoạt động'}
          </span>
          <span
            className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getTierColor(
              customer.currentTier?.displayName,
            )}`}
          >
            {customer.currentTier?.displayName || 'Chưa phân hạng'}
          </span>
          <span
            className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getBehaviorColor(
              customer.currentBehavior?.behaviorType,
            )}`}
          >
            {customer.behaviorDisplay}
          </span>
        </div>
      </div>
    </div>
  );
}
