'use client';

import type { CustomerDisplayData } from '@/hooks/customers/use-customer-data';
import { format as formatDate } from 'date-fns';

type PersonalInfoSectionProps = {
  customer: CustomerDisplayData;
};

export default function PersonalInfoSection({
  customer,
}: PersonalInfoSectionProps) {
  if (!customer.birthday) {
    return null;
  }

  return (
    <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200 mt-6">
      <h5 className="font-medium text-gray-900 mb-4 pb-2 border-b border-yellow-300">
        👤 Thông tin cá nhân
      </h5>
      <div className="grid grid-cols-2 gap-4">
        <div className="border-r border-yellow-300 pr-4">
          <span className="block text-sm font-medium text-gray-700 mb-1">
            Sinh nhật
          </span>
          <p className="text-sm text-gray-900">
            {formatDate(new Date(customer.birthday), 'dd/MM/yyyy')}
          </p>
        </div>
        <div>
          <span className="block text-sm font-medium text-gray-700 mb-1">
            Tuổi
          </span>
          <p className="text-sm text-gray-900">
            {customer.age ? `${customer.age} tuổi` : 'N/A'}
          </p>
        </div>
      </div>
    </div>
  );
}
