'use client';

import type { GetTopPerformersWidgetsQuery } from '@/generated/graphql';
import TitleWithDescription from '@/components/design/title-with-description';
import { Button } from '@/components/shadcn-ui/button';
import { Dialog, DialogBody, DialogContent, DialogHeader, DialogTitle } from '@/components/shadcn-ui/dialog';
import { useState } from 'react';

type TopPerformersAndProductsProps = {
  topPerformersData?: GetTopPerformersWidgetsQuery;
};

const TopPerformersAndProducts = ({ topPerformersData }: TopPerformersAndProductsProps) => {
  // Lấy data từ API thay vì sử dụng data mẫu
  const topProducts = topPerformersData?.getTopPerformersWidgets?.topProducts?.products || [];
  const topEmployees = topPerformersData?.getTopPerformersWidgets?.topSalesEmployees?.employees || [];
  const [openEmployees, setOpenEmployees] = useState(false);
  const [openProducts, setOpenProducts] = useState(false);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Top Sales Performers */}
      <div className="bg-white p-6 rounded-lg shadow">
        <TitleWithDescription
          className="flex items-center justify-between gap-2 mb-3"
          classNameTitle="text-base"
          title="Top nhân viên kinh doanh"
        >
          <Button variant="link" className="p-0" onClick={() => setOpenEmployees(true)}>Chi tiết</Button>
        </TitleWithDescription>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2 text-sm font-medium text-gray-600">Nhân viên</th>
                <th className="text-right py-2 text-sm font-medium text-gray-600">Doanh thu</th>
                <th className="text-right py-2 text-sm font-medium text-gray-600">Deals</th>
                <th className="text-right py-2 text-sm font-medium text-gray-600">Tỷ lệ</th>
              </tr>
            </thead>
            <tbody>
              {topPerformersData?.getTopPerformersWidgets?.topSalesEmployees.employees?.map(performer => (
                <tr key={`${performer.rank}-${performer.fullName}`} className="border-b hover:bg-gray-50">
                  <td className="py-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                        {performer.fullName?.charAt(0)}
                      </div>
                      <span className="font-medium text-sm">{performer.fullName}</span>
                    </div>
                  </td>
                  <td className="text-right py-3 font-medium text-sm">{performer.formattedRevenue}</td>
                  <td className="text-right py-3 text-sm">{performer.totalDeals}</td>
                  <td className="text-right py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${(performer.totalDeals ?? 0) >= 50 ? 'bg-green-100 text-green-800' : (performer.totalDeals ?? 0) >= 30 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>
                      {performer.formattedConversionRate}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Top Products */}
      <div className="bg-white p-6 rounded-lg shadow">
        <TitleWithDescription
          className="flex items-center justify-between gap-2 mb-3"
          classNameTitle="text-base"
          title="Top sản phẩm"
        >
          <Button variant="link" className="p-0" onClick={() => setOpenProducts(true)}>Chi tiết</Button>
        </TitleWithDescription>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2 text-sm font-medium text-gray-600">Sản phẩm</th>
                <th className="text-right py-2 text-sm font-medium text-gray-600">Doanh thu</th>
                <th className="text-right py-2 text-sm font-medium text-gray-600">Đơn vị</th>
                <th className="text-right py-2 text-sm font-medium text-gray-600">Tăng trưởng</th>
              </tr>
            </thead>
            <tbody>
              {topProducts.map(product => (
                <tr key={`${product.rank}-${product.productName}`} className="border-b hover:bg-gray-50">
                  <td className="py-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg flex items-center justify-center text-white text-xs font-bold">
                        {product.productName?.charAt(0)}
                      </div>
                      <div>
                        <span className="font-medium text-sm">{product.productName}</span>
                        <p className="text-xs text-gray-500">
                          #
                          {product.rank}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="text-right py-3 font-medium text-sm">{product.formattedRevenue}</td>
                  <td className="text-right py-3 text-sm">{product.quantitySold}</td>
                  <td className="text-right py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${product.growthDirection === 'UP' ? 'bg-green-100 text-green-800' : product.growthDirection === 'DOWN' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'}`}>
                      {product.formattedGrowth}
                    </span>
                  </td>
                </tr>
              ))}

              {/* Dialog: Chi tiết Top nhân viên kinh doanh */}
              <Dialog
                open={openEmployees}
                onOpenChange={setOpenEmployees}
              >
                <DialogContent size="4xl" className="max-w-5xl">
                  <DialogHeader>
                    <DialogTitle className="text-xl font-bold">Chi tiết Top nhân viên kinh doanh</DialogTitle>
                  </DialogHeader>
                  <DialogBody className="space-y-6">
                    <div className="overflow-x-auto rounded-lg border">
                      <table className="w-full text-sm">
                        <thead className="bg-gray-50 text-gray-600">
                          <tr>
                            <th className="text-left py-3 px-4 font-semibold">Nhân viên</th>
                            <th className="text-right py-3 px-4 font-semibold">Doanh thu</th>
                            <th className="text-right py-3 px-4 font-semibold">Deals</th>
                            <th className="text-right py-3 px-4 font-semibold">Tỷ lệ chốt</th>
                          </tr>
                        </thead>
                        <tbody>
                          {topEmployees.map(emp => (
                            <tr key={`${emp.rank}-${emp.fullName}`} className="border-t">
                              <td className="py-3 px-4 font-medium text-gray-800">{emp.fullName}</td>
                              <td className="py-3 px-4 text-right">{emp.formattedRevenue}</td>
                              <td className="py-3 px-4 text-right">{emp.totalDeals}</td>
                              <td className="py-3 px-4 text-right">{emp.formattedConversionRate}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </DialogBody>
                </DialogContent>
              </Dialog>

              {/* Dialog: Chi tiết Top sản phẩm */}
              <Dialog open={openProducts} onOpenChange={setOpenProducts}>
                <DialogContent size="4xl" className="max-w-5xl">
                  <DialogHeader>
                    <DialogTitle className="text-xl font-bold">Chi tiết Top sản phẩm</DialogTitle>
                  </DialogHeader>
                  <DialogBody className="space-y-6">
                    <div className="overflow-x-auto rounded-lg border">
                      <table className="w-full text-sm">
                        <thead className="bg-gray-50 text-gray-600">
                          <tr>
                            <th className="text-left py-3 px-4 font-semibold">Sản phẩm</th>
                            <th className="text-right py-3 px-4 font-semibold">Doanh thu</th>
                            <th className="text-right py-3 px-4 font-semibold">Số lượng</th>
                            <th className="text-right py-3 px-4 font-semibold">Tăng trưởng</th>
                          </tr>
                        </thead>
                        <tbody>
                          {topProducts.map(p => (
                            <tr key={`${p.rank}-${p.productName}`} className="border-t">
                              <td className="py-3 px-4 font-medium text-gray-800">{p.productName}</td>
                              <td className="py-3 px-4 text-right">{p.formattedRevenue}</td>
                              <td className="py-3 px-4 text-right">{p.quantitySold}</td>
                              <td className="py-3 px-4 text-right">{p.formattedGrowth}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </DialogBody>
                </DialogContent>
              </Dialog>

            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TopPerformersAndProducts;
