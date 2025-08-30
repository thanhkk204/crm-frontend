'use client';

import type { CustomerDisplayData } from '@/hooks/customers/use-customer-data';

type ContactInfoSectionProps = {
  customer: CustomerDisplayData;
};

export default function ContactInfoSection({
  customer,
}: ContactInfoSectionProps) {
  return (
    <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
      <h5 className="font-medium text-gray-900 mb-4 pb-2 border-b border-gray-300">
        📞 Thông tin liên hệ
      </h5>
      <div className="grid grid-cols-1 gap-4">
        <div className="border-b border-gray-200 pb-3">
          <span className="block text-sm font-medium text-gray-700 mb-1">
            Email chính
          </span>
          <p className="text-sm text-gray-900">
            {customer.primaryEmail || 'N/A'}
          </p>
        </div>
        <div className="border-b border-gray-200 pb-3">
          <span className="block text-sm font-medium text-gray-700 mb-1">
            Điện thoại
          </span>
          <p className="text-sm text-gray-900">
            {customer.primaryPhoneNumber || 'N/A'}
          </p>
        </div>
        <div>
          <span className="block text-sm font-medium text-gray-700 mb-1">
            Địa chỉ
          </span>
          <p className="text-sm text-gray-900">{customer.address || 'N/A'}</p>
          <p className="text-sm text-gray-500">
            {customer.city}
            {customer.city ? ', ' : ''}
            {customer.address}
            {' '}
            {customer.zipCode}
          </p>
        </div>
      </div>
    </div>
  );
}
