'use client';

import type { CustomerDisplayData } from '@/hooks/customers/use-customer-data';

type CustomerStatsSectionProps = {
  customer: CustomerDisplayData;
};

export default function CustomerStatsSection({ customer }: CustomerStatsSectionProps) {
  return (
    <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-6 border border-gray-200 mt-6">
      <h5 className="font-medium text-gray-900 mb-4 pb-2 border-b border-gray-300">
        📊 Thống kê khách hàng
      </h5>
      <div className="grid grid-cols-3 gap-4">
        <div className="text-center p-4 bg-white rounded-lg border border-blue-200 shadow-sm">
          {/* <div className="text-2xl font-bold text-blue-600">
            {customer.customerLifetimeDays || 0}
          </div> */}
          <div className="text-sm text-blue-700 mt-1">Ngày khách hàng</div>
        </div>
        <div className="text-center p-4 bg-white rounded-lg border border-green-200 shadow-sm">
          <div className="text-2xl font-bold text-green-600">
            {customer.formattedRevenue}
          </div>
          <div className="text-sm text-green-700 mt-1">Tổng giá trị</div>
        </div>
        <div className="text-center p-4 bg-white rounded-lg border border-purple-200 shadow-sm">
          <div className="text-2xl font-bold text-purple-600">
            {customer.formattedAverageRevenue}
          </div>
          <div className="text-sm text-purple-700 mt-1">Giá trị TB/đơn</div>
        </div>
      </div>
    </div>
  );
}
