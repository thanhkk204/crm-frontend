'use client';

import { useMemo } from 'react';
import { Label } from '@/components/shadcn-ui/label';

type OrderSummaryProps = {
  subtotal: number;
  vatRate?: number;
  creatorName?: string;
  discount?: number;
};

const OrderSummary = ({
  subtotal,
  vatRate = 0.1,
  creatorName = 'Nguyễn Sales Manager',
  discount = 0,
}: OrderSummaryProps) => {
  const vatAmount = useMemo(() => subtotal * vatRate, [subtotal, vatRate]);
  const total = useMemo(
    () => subtotal + vatAmount - discount,
    [subtotal, vatAmount, discount],
  );
  const currentTime = useMemo(() => new Date().toLocaleString('vi-VN'), []);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(amount);
  };

  return (
    <div className="space-y-4 rounded-lg border p-4">
      <h3 className="text-lg font-medium">Tổng kết đơn hàng</h3>
      <div className="space-y-2">
        <div className="flex justify-between">
          <Label>Tạm tính:</Label>
          <span className="font-medium">{formatCurrency(subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <Label>
            Thuế VAT (
            {vatRate * 100}
            %):
          </Label>
          <span className="font-medium">{formatCurrency(vatAmount)}</span>
        </div>
        <div className="flex justify-between">
          <Label>Giảm giá:</Label>
          <span className="font-medium">{formatCurrency(discount)}</span>
        </div>
        <hr className="my-2" />
        <div className="flex justify-between text-lg font-bold">
          <Label>Tổng cộng:</Label>
          <span className="text-blue-600">{formatCurrency(total)}</span>
        </div>
      </div>
      <div className="text-sm text-gray-500 space-y-1">
        <p>Mã đơn sẽ được tự động tạo khi lưu</p>
        <p>
          Người tạo:
          {creatorName}
        </p>
        <p>
          Thời gian:
          {currentTime}
        </p>
      </div>
    </div>
  );
};

export default OrderSummary;
