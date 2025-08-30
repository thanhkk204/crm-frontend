'use client';

type OrderItemsTabProps = {
  orderDetails: any;
  formatCurrency: (amount: number) => string;
};

export const OrderItemsTab = ({
  orderDetails,
  formatCurrency,
}: OrderItemsTabProps) => {
  return (
    <div className="space-y-4 p-6">
      <h3 className="text-lg font-medium text-gray-900">Chi tiết sản phẩm</h3>

      <div className="space-y-3">
        {orderDetails.products.map((item: any, index: number) => (
          <div key={index} className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="font-medium text-gray-900">{item.name}</div>
                <div className="text-sm text-gray-600 mt-1">
                  Mã:
                  {' '}
                  {item.code}
                  {' '}
                  | Danh mục:
                  {' '}
                  {item.category}
                </div>
                {item.notes && (
                  <div className="text-sm text-blue-600 mt-2">
                    📝
                    {' '}
                    {item.notes}
                  </div>
                )}
              </div>
              <div className="text-right">
                <div className="font-medium">
                  {formatCurrency(item.unitPrice)}
                  {' '}
                  x
                  {item.quantity}
                </div>
                <div className="text-lg font-bold text-blue-600">
                  {formatCurrency(item.totalPrice)}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Order Totals */}
      <div className="border-t border-gray-200 pt-4">
        <div className="bg-gray-50 rounded-lg p-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span>Tạm tính:</span>
            <span>{formatCurrency(orderDetails.subtotal)}</span>
          </div>
          {orderDetails.discount > 0 && (
            <div className="flex justify-between text-sm text-green-600">
              <span>Giảm giá:</span>
              <span>
                -
                {formatCurrency(orderDetails.discount)}
              </span>
            </div>
          )}
          <div className="flex justify-between text-sm">
            <span>Thuế VAT:</span>
            <span>{formatCurrency(orderDetails.tax)}</span>
          </div>
          <div className="border-t border-gray-200 pt-2">
            <div className="flex justify-between text-lg font-bold">
              <span>Tổng cộng:</span>
              <span className="text-blue-600">
                {formatCurrency(orderDetails.total)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
