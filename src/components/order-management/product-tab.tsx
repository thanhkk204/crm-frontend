'use client';

import type { ProductDetailData } from '@/components/order-management/product-detail-dialog';

import ProductDetailDialog from '@/components/order-management/product-detail-dialog';
import {
  useGetProductDashboardStatsQuery,
  useGetProductsPerformanceQuery,
  useGetProductVersionPerformanceQuery,
} from '@/generated/graphql';
import { DollarSign, Download, Package, TrendingUp } from 'lucide-react';
import { useState } from 'react';

type ProductMetricCardProps = {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  colorClass: string;
};

const ProductMetricCard: React.FC<ProductMetricCardProps> = ({ title, value, icon, colorClass }) => (
  <div className={`bg-gradient-to-br ${colorClass} p-6 border rounded-lg`}>
    <div className="flex items-center justify-between">
      <div>
        <div className="text-sm text-gray-600">{title}</div>
        <div className="text-2xl font-bold">{value}</div>
      </div>
      {icon}
    </div>
  </div>
);

// Helper function to format currency
const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(amount).replace('₫', 'đ');
};

export default function ProductTab() {
  const [selectedProduct, setSelectedProduct] = useState<ProductDetailData | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // GraphQL queries
  const { data: dashboardStats, loading: dashboardLoading, error: dashboardError } = useGetProductDashboardStatsQuery();
  const { data: productsPerformance, loading: performanceLoading, error: performanceError } = useGetProductsPerformanceQuery();
  const { data: variantsPerformance, loading: variantsLoading, error: variantsError } = useGetProductVersionPerformanceQuery();

  // Loading and error states
  const isLoading = dashboardLoading || performanceLoading || variantsLoading;
  const hasError = dashboardError || performanceError || variantsError;

  // Transform GraphQL data to component structure
  const productPerformanceData = productsPerformance?.getProductsPerformance || [];
  const variantsData = variantsPerformance?.getProductVersionPerformance || [];
  const dashboardData = dashboardStats?.getProductDashboardStats;

  // Map products performance data
  const productPerformance = productPerformanceData.map((product) => {
    // Calculate average order value
    const avgOrderValue = product.ordersCount > 0 ? product.totalRevenue / product.ordersCount : 0;

    return {
      id: product.productId,
      name: product.productName,
      code: product.sku,
      category: product.category,
      orderCount: product.ordersCount,
      totalQuantity: product.sold,
      totalRevenue: product.totalRevenue,
      avgOrderValue,
    };
  });

  const handleViewDetails = (product: any) => {
    // Transform the product data to include additional details
    const productDetail: ProductDetailData = {
      ...product,
      productName: product.name,
      description: `Mô tả chi tiết cho ${product.name}. Đây là sản phẩm chất lượng cao được thiết kế để đáp ứng nhu cầu của khách hàng.`,
      price: product.totalRevenue === 0 ? 'Liên hệ' : formatCurrency(product.totalRevenue),
      category: product.category,
      status: 'active' as const,
      createdDate: '15/01/2024',
      lastOrderDate: product.orderCount > 0 ? '10/06/2024' : 'Chưa có đơn hàng',
      totalCustomers: product.orderCount,
      averageOrderValue: product.orderCount > 0 ? formatCurrency(product.avgOrderValue) : 'N/A',
    };

    setSelectedProduct(productDetail);
    setIsDialogOpen(true);
  };

  const handleExportReport = () => {
    // In a real application, this would trigger the export functionality
    // You could implement CSV/Excel export here
  };

  // Loading component
  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[...Array.from({ length: 3 })].map((_, i) => (
            <div key={i} className="bg-gray-50 p-6 border rounded-lg animate-pulse">
              <div className="flex items-center justify-between">
                <div>
                  <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
                  <div className="h-8 bg-gray-200 rounded w-16"></div>
                </div>
                <div className="w-8 h-8 bg-gray-200 rounded"></div>
              </div>
            </div>
          ))}
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="animate-pulse">
            <div className="h-6 bg-gray-200 rounded w-48 mb-4"></div>
            <div className="space-y-3">
              {[...Array.from({ length: 3 })].map((_, i) => (
                <div key={i} className="h-4 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Error component
  if (hasError) {
    return (
      <div className="space-y-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-red-800">
                Không thể tải dữ liệu sản phẩm
              </h3>
              <div className="mt-2 text-sm text-red-700">
                <p>Đã xảy ra lỗi khi tải dữ liệu. Vui lòng thử lại sau.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Product Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <ProductMetricCard
          title="Tổng sản phẩm"
          value={dashboardData?.totalProduct || 0}
          icon={<Package className="w-8 h-8 text-blue-600" />}
          colorClass="from-blue-50 to-white border-blue-100"
        />
        <ProductMetricCard
          title="Doanh thu sản phẩm"
          value={formatCurrency(dashboardData?.totalRevenue || 0)}
          icon={<DollarSign className="w-8 h-8 text-green-600" />}
          colorClass="from-green-50 to-white border-green-100"
        />
        <ProductMetricCard
          title="Sản phẩm bán chạy"
          value={dashboardData?.bestSellingProduct?.productName || 'N/A'}
          icon={<TrendingUp className="w-8 h-8 text-purple-600" />}
          colorClass="from-purple-50 to-white border-purple-100"
        />

      </div>

      {/* Product Performance Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Hiệu suất Sản phẩm</h3>
            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={handleExportReport}
                className="px-3 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Download className="w-4 h-4 inline mr-2" />
                Xuất báo cáo
              </button>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Sản phẩm</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Đơn hàng</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Đã bán</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Doanh thu</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">GT TB/Đơn</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Thao tác</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {productPerformance.map(product => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-medium text-gray-900">{product.name}</div>
                      <div className="text-sm text-gray-500">
                        {product.code}
                        {' '}
                        •
                        {product.category}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{product.orderCount}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{product.totalQuantity}</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{formatCurrency(product.totalRevenue)}</td>
                  <td className="px-6 py-4 text-sm text-gray-900">{formatCurrency(product.avgOrderValue)}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <button
                        type="button"
                        onClick={() => handleViewDetails(product)}
                        className="p-1 text-gray-400 hover:text-blue-600 transition-colors"
                        title="Xem chi tiết"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </button>
                      <button
                        type="button"
                        onClick={() => { /* Edit functionality would be implemented here */ }}
                        className="p-1 text-gray-400 hover:text-green-600 transition-colors"
                        title="Chỉnh sửa"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Product Variants Performance */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Hiệu suất theo Phiên bản</h3>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {variantsData.map(product => (
              <div key={product.productId} className="border border-gray-200 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-3">{product.productName}</h4>
                <div className="space-y-2">
                  {product.variants.map((variant) => {
                    // Calculate variant revenue (mock calculation for now)
                    const variantRevenue = variant.productOrderCount * variant.variantPrice;

                    return (
                      <div key={variant.variantId} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                        <div>
                          <div className="font-medium text-sm">{variant.variantName}</div>
                          <div className="text-xs text-gray-500">{formatCurrency(variant.variantPrice)}</div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm font-medium">
                            {variant.productOrderCount}
                            {' '}
                            đơn
                          </div>
                          <div className="text-xs text-gray-500">{formatCurrency(variantRevenue)}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Product Detail Dialog */}
      <ProductDetailDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        product={selectedProduct}
      />
    </div>
  );
}
