'use client';

// Không cần import type cũ nữa
import TitleWithDescription from '@/components/design/title-with-description';
import { Button } from '@/components/shadcn-ui/button';
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/shadcn-ui/dialog';
import { numberMoneyVND } from '@/utils/functions';
import { useState } from 'react';

// Helper function to format revenue string
const formatRevenueString = (revenue: string): string => {
  const numericValue = Number.parseFloat(revenue);
  if (Number.isNaN(numericValue)) {
    return revenue; // Return original if not a valid number
  }
  return numberMoneyVND(numericValue);
};

type TopEmployee = {
  firstName: string;
  lastName: string;
  fullName: string;
  revenue: string;
  rate: string;
  deal: string;
};
type TopProduct = {
  id: string;
  name: string;
  category: string;
  revenue: string;
  rate: string;
  deal: string;
};
type TopPerformersAndProductsProps = {
  topEmployees: TopEmployee[];
  topProducts: TopProduct[];
};

const TopPerformersAndProducts = ({
  topEmployees,
  topProducts,
}: TopPerformersAndProductsProps) => {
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
          <Button
            variant="link"
            className="p-0"
            onClick={() => setOpenEmployees(true)}
          >
            Chi tiết
          </Button>
        </TitleWithDescription>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2 text-sm font-medium text-gray-600">
                  Nhân viên
                </th>
                <th className="text-right py-2 text-sm font-medium text-gray-600">
                  Doanh thu
                </th>
                <th className="text-right py-2 text-sm font-medium text-gray-600">
                  Deals
                </th>
                <th className="text-right py-2 text-sm font-medium text-gray-600">
                  Tỷ lệ
                </th>
              </tr>
            </thead>
            <tbody>
              {topEmployees.map(performer => (
                <tr
                  key={performer.fullName}
                  className="border-b hover:bg-gray-50"
                >
                  <td className="py-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                        {performer.fullName?.charAt(0)}
                      </div>
                      <span className="font-medium text-sm">
                        {performer.fullName}
                      </span>
                    </div>
                  </td>
                  <td className="text-right py-3 font-medium text-sm">
                    {formatRevenueString(performer.revenue)}
                  </td>
                  <td className="text-right py-3 text-sm">{performer.deal}</td>
                  <td className="text-right py-3">
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {performer.rate}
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
          <Button
            variant="link"
            className="p-0"
            onClick={() => setOpenProducts(true)}
          >
            Chi tiết
          </Button>
        </TitleWithDescription>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2 text-sm font-medium text-gray-600">
                  Sản phẩm
                </th>
                <th className="text-right py-2 text-sm font-medium text-gray-600">
                  Doanh thu
                </th>
                <th className="text-right py-2 text-sm font-medium text-gray-600">
                  Đơn vị
                </th>
                <th className="text-right py-2 text-sm font-medium text-gray-600">
                  Tăng trưởng
                </th>
              </tr>
            </thead>
            <tbody>
              {topProducts.map(product => (
                <tr key={product.id} className="border-b hover:bg-gray-50">
                  <td className="py-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-500 rounded-lg flex items-center justify-center text-white text-xs font-bold">
                        {product.name?.charAt(0)}
                      </div>
                      <div>
                        <span className="font-medium text-sm">
                          {product.name}
                        </span>
                        <p className="text-xs text-gray-500">
                          {product.category}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="text-right py-3 font-medium text-sm">
                    {formatRevenueString(product.revenue)}
                  </td>
                  <td className="text-right py-3 text-sm">{product.deal}</td>
                  <td className="text-right py-3">
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {product.rate}
                    </span>
                  </td>
                </tr>
              ))}

              {/* Dialog: Chi tiết Top nhân viên kinh doanh */}
              <Dialog open={openEmployees} onOpenChange={setOpenEmployees}>
                <DialogContent size="4xl" className="max-w-5xl">
                  <DialogHeader>
                    <DialogTitle className="text-xl font-bold">
                      Chi tiết Top nhân viên kinh doanh
                    </DialogTitle>
                  </DialogHeader>
                  <DialogBody className="space-y-6">
                    <div className="overflow-x-auto rounded-lg border">
                      <table className="w-full text-sm">
                        <thead className="bg-gray-50 text-gray-600">
                          <tr>
                            <th className="text-left py-3 px-4 font-semibold">
                              Nhân viên
                            </th>
                            <th className="text-right py-3 px-4 font-semibold">
                              Doanh thu
                            </th>
                            <th className="text-right py-3 px-4 font-semibold">
                              Deals
                            </th>
                            <th className="text-right py-3 px-4 font-semibold">
                              Tỷ lệ chốt
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {topEmployees.map(emp => (
                            <tr key={emp.fullName} className="border-t">
                              <td className="py-3 px-4 font-medium text-gray-800">
                                {emp.fullName}
                              </td>
                              <td className="py-3 px-4 text-right">
                                {formatRevenueString(emp.revenue)}
                              </td>
                              <td className="py-3 px-4 text-right">
                                {emp.deal}
                              </td>
                              <td className="py-3 px-4 text-right">
                                {emp.rate}
                              </td>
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
                    <DialogTitle className="text-xl font-bold">
                      Chi tiết Top sản phẩm
                    </DialogTitle>
                  </DialogHeader>
                  <DialogBody className="space-y-6">
                    <div className="overflow-x-auto rounded-lg border">
                      <table className="w-full text-sm">
                        <thead className="bg-gray-50 text-gray-600">
                          <tr>
                            <th className="text-left py-3 px-4 font-semibold">
                              Sản phẩm
                            </th>
                            <th className="text-right py-3 px-4 font-semibold">
                              Doanh thu
                            </th>
                            <th className="text-right py-3 px-4 font-semibold">
                              Số lượng
                            </th>
                            <th className="text-right py-3 px-4 font-semibold">
                              Tăng trưởng
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {topProducts.map(p => (
                            <tr key={p.id} className="border-t">
                              <td className="py-3 px-4 font-medium text-gray-800">
                                {p.name}
                              </td>
                              <td className="py-3 px-4 text-right">
                                {formatRevenueString(p.revenue)}
                              </td>
                              <td className="py-3 px-4 text-right">{p.deal}</td>
                              <td className="py-3 px-4 text-right">{p.rate}</td>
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
