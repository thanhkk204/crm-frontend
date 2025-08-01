'use client';

import type { ProductDetailData } from '@/components/order-management/product-detail-dialog';
// Added Column type
import { GiftIcon } from '@/components/icons';
import ProductDetailDialog from '@/components/order-management/product-detail-dialog';

import ReactTableGridCustom from '@/components/react-table-grid-custom'; // Added ReactTableGridCustom
import StatCard from '@/components/sales-activities/stat-card';
import { Button } from '@/components/shadcn-ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/shadcn-ui/card';
import { GetProductPerformanceColumns } from '@/configs/columns/product-performance-columns';
import { productPerformanceData } from '@/configs/fake-data/product-performance-data';
import { get } from 'lodash-es'; // Added get for defaultColumnOptions
import { Download } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { BsGraphDownArrow, BsGraphUpArrow } from 'react-icons/bs'; // Added BsGraphDownArrow
// Corrected import path for FiMoreVertical
// Added icons for actions
import { MdAttachMoney } from 'react-icons/md';

type VersionPerformanceItemProps = {
  name: string;
  price: string;
  orders: number;
  revenue: string;
  t: any;
};

const VersionPerformanceItem: React.FC<VersionPerformanceItemProps> = ({ name, price, orders, revenue, t }) => (
  <div className="flex justify-between items-center p-2 rounded-md bg-gray-50 hover:bg-gray-100">
    <div>
      <p className="font-medium">{name}</p>
      <p className="text-sm text-muted-foreground">{price}</p>
    </div>
    <div className="text-right">
      <p className="font-medium">
        {orders}
        {' '}
        {t('order_management.product_tab.orders_short')}
      </p>
      <p className="text-sm text-muted-foreground">{revenue}</p>
    </div>
  </div>
);

export default function ProductTab() {
  const t = useTranslations();
  const [selectedProduct, setSelectedProduct] = useState<ProductDetailData | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleViewDetails = (product: any) => {
    // Transform the product data to include additional details
    const productDetail: ProductDetailData = {
      ...product,
      description: `Mô tả chi tiết cho ${product.productName}. Đây là sản phẩm chất lượng cao được thiết kế để đáp ứng nhu cầu của khách hàng.`,
      price: product.revenue === '0 đ' ? 'Liên hệ' : product.revenue,
      category: product.productType,
      status: 'active' as const,
      createdDate: '15/01/2024',
      lastOrderDate: product.orders > 0 ? '10/06/2024' : 'Chưa có đơn hàng',
      totalCustomers: product.orders,
      averageOrderValue: product.orders > 0 ? product.revenue : 'N/A',
    };

    setSelectedProduct(productDetail);
    setIsDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title={t('order_management.product_tab.total_products')}
          value="2"
          percentage={0}
          previousValue="2"
          icon={<GiftIcon size={20} />}
          baseColor="blue"
        />
        <StatCard
          title={t('order_management.product_tab.product_revenue')}
          value="8.000.000 đ"
          percentage={20}
          previousValue="6.600.000 đ"
          icon={<MdAttachMoney size={20} />}
          baseColor="green"
        />
        <StatCard
          title={t('order_management.product_tab.best_selling_product')}
          value="Gói Tư Vấn CRM"
          percentage={10}
          previousValue="Gói Tư Vấn CRM"
          icon={<BsGraphUpArrow size={20} />}
          baseColor="purple"
        />
        <StatCard
          title={t('order_management.product_tab.conversion_rate')}
          value="60.9%"
          percentage={-5}
          previousValue="64.1%"
          icon={<BsGraphDownArrow size={20} />}
          baseColor="red"
        />
      </div>

      {/* Product Performance */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>{t('order_management.product_tab.product_performance')}</CardTitle>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            {t('order_management.product_tab.export_report')}
          </Button>
        </CardHeader>
        <CardContent>
          <ReactTableGridCustom
            columns={GetProductPerformanceColumns({ onViewDetails: handleViewDetails })}
            className="w-full"
            data={productPerformanceData}
            rowKeyGetter={row => row.id}
            defaultColumnOptions={{
              renderCell: ({ column, row }) => {
                const value = get(row, column.key);
                return [null, undefined, ''].includes(value as any) ? '-' : value;
              },
            }}
            hiddenSTT={true}
          />
        </CardContent>
      </Card>

      {/* Performance by Version */}
      <Card>
        <CardHeader>
          <CardTitle>{t('order_management.product_tab.performance_by_version')}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            {/* Gói Tư Vấn CRM Versions */}
            <Card>
              <CardHeader>
                <CardTitle>Gói Tư Vấn CRM</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <VersionPerformanceItem name="Cơ bản" price="5.000.000 đ" orders={0} revenue="0 đ" t={t} />
                <div className="border-t border-gray-200 my-2"></div>
                <VersionPerformanceItem name="Nâng cao" price="8.000.000 đ" orders={1} revenue="8.000.000 đ" t={t} />
                <div className="border-t border-gray-200 my-2"></div>
                <VersionPerformanceItem name="Cao cấp" price="12.000.000 đ" orders={0} revenue="0 đ" t={t} />
              </CardContent>
            </Card>

            {/* Phần Mềm ERP Versions */}
            <Card>
              <CardHeader>
                <CardTitle>Phần Mềm ERP</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <VersionPerformanceItem name="Starter" price="15.000.000 đ" orders={0} revenue="0 đ" t={t} />
                <div className="border-t border-gray-200 my-2"></div>
                <VersionPerformanceItem name="Professional" price="25.000.000 đ" orders={0} revenue="0 đ" t={t} />
                <div className="border-t border-gray-200 my-2"></div>
                <VersionPerformanceItem name="Enterprise" price="50.000.000 đ" orders={0} revenue="0 đ" t={t} />
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>

      {/* Product Detail Dialog */}
      <ProductDetailDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        product={selectedProduct}
      />
    </div>
  );
}
