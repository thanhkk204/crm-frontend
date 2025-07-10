// src/components/core-ui/card-product.tsx
import BadgeStatus from '@/components/ui/badge-status';
import { Eye, Pencil } from 'lucide-react';

export type ProductRow = {
  name: string;
  description: string;
  price: string;
  profit: string;
  stock: number;
  sold: number;
  category: string;
  status: { label: string; color: string };
};

export const CardProduct = ({
  name,
  description,
  price,
  profit,
  stock,
  sold,
  category,
  status,
}: ProductRow) => (
  <div className="bg-white rounded-xl p-5 shadow flex flex-col gap-2 min-w-[320px] relative">
    <div className="flex items-center justify-between">
      <span className="font-bold text-lg">{name}</span>
      <BadgeStatus color={status.color as any}>{status.label}</BadgeStatus>
    </div>
    <div className="text-sm text-muted-foreground">{description}</div>
    <div className="grid grid-cols-2 gap-2 text-sm mt-2">
      <div>
        <div className="font-medium">Giá bán:</div>
        <div className="font-bold">{price}</div>
      </div>
      <div>
        <div className="font-medium">Lợi nhuận:</div>
        <div className="font-bold text-green-600">{profit}</div>
      </div>
      <div>
        <div className="font-medium">Tồn kho:</div>
        <div className="font-bold">{stock}</div>
      </div>
      <div>
        <div className="font-medium">Đã bán:</div>
        <div className="font-bold">{sold}</div>
      </div>
    </div>
    <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
      <span>
        <span className="inline-block px-2 py-1 rounded bg-gray-100">{category}</span>
      </span>
      <div className="flex gap-2">
        <Eye size={16} className="cursor-pointer" />
        <Pencil size={16} className="cursor-pointer" />
      </div>
    </div>
  </div>
);
