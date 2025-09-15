'use client';

import type { SelectedItem } from '@/hooks/order/use-order-submission';
import { Button } from '@/components/shadcn-ui/button';
import { Label } from '@/components/shadcn-ui/label';
import { X } from 'lucide-react';
import { memo } from 'react';

type SelectedProductsListProps = {
  items: SelectedItem[];
  onUpdateQuantity: (itemId: string, newQuantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  totalAmount: number;
};

const SelectedProductsList = memo(
  ({ items, onUpdateQuantity, onRemoveItem }: SelectedProductsListProps) => {
    return (
      <div className="mt-6 space-y-4">
        <Label className="text-base font-medium">Sản phẩm đã chọn</Label>
        <div className="space-y-4">
          {items.map(item => (
            <div
              key={item.id}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
            >
              <div className="space-y-1 flex-1">
                <div className="font-medium">{item.name}</div>
                {item.variantName && (
                  <div className="text-sm text-gray-500">
                    Gói:
                    {' '}
                    {item.variantName}
                  </div>
                )}
                {item.note && (
                  <div className="text-sm text-gray-500">
                    Ghi chú:
                    {' '}
                    {item.note}
                  </div>
                )}
              </div>
              <div className="flex items-center gap-4">
                <div className="text-sm font-medium">
                  {new Intl.NumberFormat('vi-VN', {
                    style: 'currency',
                    currency: 'VND',
                  }).format(item.price)}
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() =>
                      onUpdateQuantity(item.id || '', item.quantity - 1)}
                  >
                    -
                  </Button>
                  <span className="w-8 text-center">{item.quantity}</span>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() =>
                      onUpdateQuantity(item.id || '', item.quantity + 1)}
                  >
                    +
                  </Button>
                </div>
                <div className="w-32 text-right font-medium">
                  {new Intl.NumberFormat('vi-VN', {
                    style: 'currency',
                    currency: 'VND',
                  }).format(item.total)}
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-red-500"
                  onClick={() => onRemoveItem(item.id || '')}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  },
);

SelectedProductsList.displayName = 'SelectedProductsList';

export default SelectedProductsList;
