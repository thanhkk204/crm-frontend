'use client';

import type { CustomerDisplayData } from '@/hooks/customers/use-customer-data';

type CompanyInfoSectionProps = {
  customer: CustomerDisplayData;
};

export default function CompanyInfoSection({
  customer,
}: CompanyInfoSectionProps) {
  return (
    <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
      <h5 className="font-medium text-gray-900 mb-4 pb-2 border-b border-blue-300">
        🏢 Thông tin công ty
      </h5>
      <div className="grid grid-cols-1 gap-4">
        <div className="border-b border-blue-200 pb-3">
          <span className="block text-sm font-medium text-gray-700 mb-1">
            Công ty
          </span>
          <p className="text-sm text-gray-900">
            {customer.companyName || 'N/A'}
          </p>
        </div>
        <div className="border-b border-blue-200 pb-3">
          <span className="block text-sm font-medium text-gray-700 mb-1">
            Chức vụ
          </span>
          <p className="text-sm text-gray-900">{customer.jobTitle || 'N/A'}</p>
        </div>
        {/* <div>
          <span className="block text-sm font-medium text-gray-700 mb-1">Website</span>
          <p className="text-sm text-gray-900">{customer.com || 'N/A'}</p>
        </div> */}
      </div>
    </div>
  );
}
