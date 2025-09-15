'use client';

import { Badge } from '@/components/shadcn-ui/badge';
import { Button } from '@/components/shadcn-ui/button';
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/shadcn-ui/dialog';
import { Progress } from '@/components/shadcn-ui/progress';
import { BsGraphUpArrow } from 'react-icons/bs';
import { FiPackage, FiTrendingUp } from 'react-icons/fi';
import { MdAttachMoney } from 'react-icons/md';

export type ProductDetailData = {
  id: string;
  productName: string;
  productCode: string;
  productType: string;
  orders: number;
  sold: number;
  revenue: string;
  conversionRate: string;
  // Additional details for the dialog
  description?: string;
  price?: string;
  category?: string;
  status?: 'active' | 'inactive';
  createdDate?: string;
  lastOrderDate?: string;
  totalCustomers?: number;
  averageOrderValue?: string;
};

type ProductDetailDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product: ProductDetailData | null;
};

export default function ProductDetailDialog({
  open,
  onOpenChange,
  product,
}: ProductDetailDialogProps) {
  if (!product) {
    return null;
  }

  const conversionRateValue = Number.parseFloat(product.conversionRate);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size="4xl" className="max-w-4xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <FiPackage className="w-5 h-5 text-blue-600" />
            </div>
            Chi tiết sản phẩm
          </DialogTitle>
          <DialogDescription>
            Thông tin chi tiết về hiệu suất và doanh số của sản phẩm
          </DialogDescription>
        </DialogHeader>

        <DialogBody>
          <div className="space-y-6">
            {/* Product Basic Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {product.productName}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="secondary">{product.productCode}</Badge>
                    <Badge variant="outline">{product.productType}</Badge>
                    <Badge
                      variant={
                        product.status === 'active' ? 'default' : 'destructive'
                      }
                    >
                      {product.status === 'active'
                        ? 'Đang hoạt động'
                        : 'Ngừng hoạt động'}
                    </Badge>
                  </div>
                </div>

                {product.description && (
                  <div>
                    <h4 className="font-medium text-gray-700 mb-2">Mô tả</h4>
                    <p className="text-gray-600 text-sm">
                      {product.description}
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium text-gray-700 mb-1">Giá bán</h4>
                    <p className="text-lg font-semibold text-green-600">
                      {product.price || 'Liên hệ'}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-700 mb-1">Danh mục</h4>
                    <p className="text-gray-900">
                      {product.category || product.productType}
                    </p>
                  </div>
                </div>
              </div>

              {/* Performance Stats */}
              <div className="space-y-4">
                <h4 className="font-medium text-gray-700">
                  Thống kê hiệu suất
                </h4>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <FiPackage className="w-4 h-4 text-blue-600" />
                      <span className="text-sm font-medium text-blue-700">
                        Đơn hàng
                      </span>
                    </div>
                    <p className="text-2xl font-bold text-blue-900">
                      {product.orders}
                    </p>
                    <p className="text-xs text-blue-600">Tổng số đơn hàng</p>
                  </div>

                  <div className="bg-green-50 p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <MdAttachMoney className="w-4 h-4 text-green-600" />
                      <span className="text-sm font-medium text-green-700">
                        Doanh thu
                      </span>
                    </div>
                    <p className="text-2xl font-bold text-green-900">
                      {product.revenue}
                    </p>
                    <p className="text-xs text-green-600">Tổng doanh thu</p>
                  </div>

                  <div className="bg-purple-50 p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <BsGraphUpArrow className="w-4 h-4 text-purple-600" />
                      <span className="text-sm font-medium text-purple-700">
                        Đã bán
                      </span>
                    </div>
                    <p className="text-2xl font-bold text-purple-900">
                      {product.sold}
                    </p>
                    <p className="text-xs text-purple-600">Số lượng đã bán</p>
                  </div>

                  <div className="bg-orange-50 p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <FiTrendingUp className="w-4 h-4 text-orange-600" />
                      <span className="text-sm font-medium text-orange-700">
                        Khách hàng
                      </span>
                    </div>
                    <p className="text-2xl font-bold text-orange-900">
                      {product.totalCustomers || product.orders}
                    </p>
                    <p className="text-xs text-orange-600">Tổng khách hàng</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 my-6"></div>

            {/* Conversion Rate */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="font-medium text-gray-700">Tỷ lệ chuyển đổi</h4>
                <span className="text-lg font-semibold text-gray-900">
                  {product.conversionRate}
                  %
                </span>
              </div>
              <Progress value={conversionRateValue} className="h-3" />
              <div className="flex justify-between text-sm text-gray-500">
                <span>0%</span>
                <span>50%</span>
                <span>100%</span>
              </div>
            </div>

            <div className="border-t border-gray-200 my-6"></div>

            {/* Additional Info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <h5 className="font-medium text-gray-700 mb-1">Ngày tạo</h5>
                <p className="text-gray-600">
                  {product.createdDate || '01/01/2024'}
                </p>
              </div>
              <div>
                <h5 className="font-medium text-gray-700 mb-1">
                  Đơn hàng gần nhất
                </h5>
                <p className="text-gray-600">
                  {product.lastOrderDate || 'Chưa có đơn hàng'}
                </p>
              </div>
              <div>
                <h5 className="font-medium text-gray-700 mb-1">
                  Giá trị đơn hàng TB
                </h5>
                <p className="text-gray-600">
                  {product.averageOrderValue || 'N/A'}
                </p>
              </div>
            </div>
          </div>
        </DialogBody>
        {/* Footer Actions */}
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Đóng
          </Button>
          <Button>Chỉnh sửa sản phẩm</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
