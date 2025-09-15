'use client';
import type { CustomerDisplayData } from '@/hooks/customers/use-customer-data';
import { useFindOneRecord } from '@/hooks/object-record/use-find-one-record';
import { CoreObjectNameSingular } from '@/types/graphql';
import { CreditCard, Package } from 'lucide-react';

type CustomerOrdersTabProps = {
  customer: CustomerDisplayData;
};

export default function CustomerOrdersTab({
  customer,
}: CustomerOrdersTabProps) {
  const { record: data } = useFindOneRecord({
    objectNameSingular: CoreObjectNameSingular.Person,
    objectRecordId: customer.id,
  });

  const orderHistories = data?.customerHistories || [];
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border border-green-200">
        <h5 className="font-medium text-gray-900 flex items-center">
          <CreditCard className="w-5 h-5 mr-2 text-green-600" />
          Lịch sử mua hàng
        </h5>
        <div className="text-sm text-gray-600 bg-white px-3 py-1 rounded-full border border-green-200">
          Tổng giá trị:
          {' '}
          <span className="font-medium text-green-600">
            {customer.formattedRevenue}
          </span>
        </div>
      </div>

      {/* Thống kê tổng quan */}
      <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
        <h6 className="font-medium text-gray-900 mb-3 pb-2 border-b border-gray-200">
          📈 Thống kê mua hàng
        </h6>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
            <div className="text-lg font-bold text-green-600">
              {customer.formattedRevenue}
            </div>
            <div className="text-xs text-green-700 mt-1">Tổng giá trị</div>
          </div>
          <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="text-lg font-bold text-blue-600">
              {customer.formattedAverageRevenue}
            </div>
            <div className="text-xs text-blue-700 mt-1">
              Giá trị đơn hàng TB
            </div>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg border border-purple-200">
            <div className="text-lg font-bold text-purple-600">
              {customer.daysSinceLastOrderDisplay}
            </div>
            <div className="text-xs text-purple-700 mt-1">Lần mua cuối</div>
          </div>
        </div>
      </div>

      {/* Chi tiết sản phẩm đã mua */}
      <div className="space-y-3 max-h-96 overflow-y-auto">
        <h6 className="font-medium text-gray-900 flex items-center">
          <Package className="w-4 h-4 mr-2 text-gray-600" />
          Chi tiết sản phẩm đã mua
        </h6>
        {orderHistories.length === 0 ? (
          <div className="text-center py-12 bg-gray-50 border border-gray-200 rounded-lg">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Package className="w-8 h-8 text-gray-400" />
            </div>
            <h6 className="font-medium text-gray-900 mb-2">Chưa có đơn hàng</h6>
            <p className="text-gray-500 mb-4">
              Khách hàng chưa có đơn hàng nào
            </p>
          </div>
        ) : (
          orderHistories.map((order: any, index: number) => (
            <div
              key={order.id}
              className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center border border-blue-200">
                    <Package className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h6 className="font-medium text-gray-900">
                      Đơn hàng #
                      {order.id.slice(-6)}
                    </h6>
                    <p className="text-sm text-gray-600">
                      Ngày mua:
                      {order.eventAt
                        ? new Date(order.eventAt).toLocaleDateString()
                        : '-'}
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 text-xs rounded-full border bg-green-100 text-green-800 border-green-200">
                  Tổng đơn:
                  {order.totalOrders}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-4 py-3 border-t border-gray-100">
                <div className="text-center">
                  <div className="text-sm font-medium text-gray-900">
                    {order.totalOrders}
                  </div>
                  <div className="text-xs text-gray-500">Số lượng đơn</div>
                </div>
                <div className="text-center">
                  <div className="text-sm font-medium text-gray-900">
                    {order.averageOrderValue?.toLocaleString()}
                  </div>
                  <div className="text-xs text-gray-500">Giá trị TB</div>
                </div>
                <div className="text-center">
                  <div className="text-sm font-medium text-gray-900">
                    {order.totalOrderValue?.toLocaleString()}
                  </div>
                  <div className="text-xs text-gray-500">Tổng tiền</div>
                </div>
                <div className="text-center">
                  <div className="text-sm font-medium text-gray-900">
                    {order.eventAt
                      ? new Date(order.eventAt).toLocaleDateString()
                      : '-'}
                  </div>
                  <div className="text-xs text-gray-500">Ngày mua</div>
                </div>
              </div>
              {/* Đường kẻ phân cách giữa các sản phẩm */}
              {index < orderHistories.length - 1 && (
                <div className="mt-4 border-b border-gray-100"></div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
