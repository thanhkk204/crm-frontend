/* eslint-disable style/indent */
'use client';

import type { CustomerDisplayData } from '@/hooks/customers/use-customer-data';
import {
  generateInitials,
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
        className={`w-16 h-16 rounded-full flex items-center justify-center text-white text-xl font-medium ${customer.statusDisplay === 'Hoạt động' ? 'bg-green-600' : 'bg-gray-600'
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
              customer.statusDisplay === 'Hoạt động',
            )}`}
          >
            {customer.statusDisplay}
          </span>
          <span
            className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getTierColor(
              customer.tierDisplay,
            )}`}
          >
            {customer.tierDisplay || 'Chưa phân hạng'}
          </span>
          {/* Behavior badge can be styled as needed, here just show the label */}
          <span
            className="inline-flex px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-600"
          >
            {customer.behaviorDisplay}
          </span>
        </div>
      </div>
    </div>
  );
}
