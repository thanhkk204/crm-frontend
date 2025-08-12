'use client';

import type { CustomerDisplayData } from '@/hooks/customers/use-customer-data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/shadcn-ui/avatar';
import { Badge } from '@/components/shadcn-ui/badge';
import { Button } from '@/components/shadcn-ui/button';
import { DialogBody, DialogContent, DialogFooter, DialogHeader, DialogTitle, NonModalDialog } from '@/components/shadcn-ui/dialog';
import { Label } from '@/components/shadcn-ui/label';
import { CustomerBehaviorType } from '@/generated/graphql';
import {
  IconBuilding,
  IconCalendar,
  IconCurrencyDollar,
  IconMail,
  IconMapPin,
  IconPhone,
  IconShoppingCart,
  IconTrendingUp,
} from '@tabler/icons-react';

type CustomerDetailModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  customer?: CustomerDisplayData;
  onEdit?: (customer: CustomerDisplayData) => void;
  onDelete?: (customer: CustomerDisplayData) => void;
  onViewOrders?: (customer: CustomerDisplayData) => void;
};

// Helper function to get tier color
const getTierColor = (tier?: string): string => {
  switch (tier?.toLowerCase()) {
    case 'kim cương':
    case 'diamond':
      return 'bg-cyan-100 text-cyan-800';
    case 'vàng':
    case 'gold':
      return 'bg-yellow-100 text-yellow-800';
    case 'bạc':
    case 'silver':
      return 'bg-gray-100 text-gray-800';
    case 'đồng':
    case 'bronze':
      return 'bg-orange-100 text-orange-800';
    default:
      return 'bg-gray-100 text-gray-600';
  }
};

// Helper function to get behavior color
const getBehaviorColor = (behaviorType?: CustomerBehaviorType): string => {
  switch (behaviorType) {
    case CustomerBehaviorType.NEW_CUSTOMER:
      return 'bg-blue-100 text-blue-800';
    case CustomerBehaviorType.RETAINED_CUSTOMER:
      return 'bg-green-100 text-green-800';
    case CustomerBehaviorType.GROWING_CUSTOMER:
      return 'bg-purple-100 text-purple-800';
    case CustomerBehaviorType.RETURNING_CUSTOMER:
      return 'bg-indigo-100 text-indigo-800';
    case CustomerBehaviorType.CHURNED_CUSTOMER:
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-600';
  }
};

// Helper function to get status color
const getStatusColor = (isActive?: boolean): string => {
  return isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';
};

const CustomerDetailModal = ({
  open,
  onOpenChange,
  customer,
  onEdit,
  onDelete,
  onViewOrders,
}: CustomerDetailModalProps) => {
  if (!customer) {
    return null;
  }

  const initials = customer.fullName
    .split(' ')
    .map((n: string) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const createdDate = new Date(customer.createdAt).toLocaleDateString('vi-VN');
  const lastOrderDate = customer.lastOrderDate
    ? new Date(customer.lastOrderDate).toLocaleDateString('vi-VN')
    : 'Chưa có đơn hàng';

  return (
    <NonModalDialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="flex flex-row items-center justify-between space-y-0 pb-4 border-b border-gray-200">
          <div className="flex items-center space-x-4">
            <Avatar className="h-12 w-12">
              {customer.avatarUrl
                ? (
                  // eslint-disable-next-line style/indent
                  <AvatarImage src={customer.avatarUrl} alt={customer.fullName} />
                  // eslint-disable-next-line style/indent
                )
                : null}
              <AvatarFallback className="bg-blue-100 text-blue-800 font-medium text-lg">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div>
              <DialogTitle className="text-xl font-semibold text-gray-900">
                {customer.fullName}
              </DialogTitle>
              <p className="text-sm text-gray-500 mt-1">
                Chi tiết thông tin khách hàng
              </p>
            </div>
          </div>
        </DialogHeader>

        <DialogBody>
          <div className="space-y-6 py-4">
            {/* Basic Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900">Thông tin liên hệ</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="p-2 bg-blue-100 rounded-full">
                    <IconMail size={16} className="text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <Label className="text-xs font-medium text-gray-500">Email</Label>
                    <p className="text-sm text-gray-900">{customer.email}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="p-2 bg-green-100 rounded-full">
                    <IconPhone size={16} className="text-green-600" />
                  </div>
                  <div className="flex-1">
                    <Label className="text-xs font-medium text-gray-500">Điện thoại</Label>
                    <p className="text-sm text-gray-900">{customer.phone || 'Chưa có số điện thoại'}</p>
                  </div>
                </div>

                {customer.companyName && (
                  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <div className="p-2 bg-purple-100 rounded-full">
                      <IconBuilding size={16} className="text-purple-600" />
                    </div>
                    <div className="flex-1">
                      <Label className="text-xs font-medium text-gray-500">Công ty</Label>
                      <p className="text-sm text-gray-900">{customer.companyName}</p>
                      {customer.jobTitle && (
                        <p className="text-xs text-gray-500">{customer.jobTitle}</p>
                      )}
                    </div>
                  </div>
                )}

                {customer.city && (
                  <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <div className="p-2 bg-orange-100 rounded-full">
                      <IconMapPin size={16} className="text-orange-600" />
                    </div>
                    <div className="flex-1">
                      <Label className="text-xs font-medium text-gray-500">Địa chỉ</Label>
                      <p className="text-sm text-gray-900">{customer.city}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Customer Status & Classification */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900">Phân loại khách hàng</h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-gray-500">Hạng khách hàng</Label>
                  <div>
                    <Badge className={`${getTierColor(customer.currentTier?.displayName)} font-medium hover:bg-inherit hover:text-inherit`}>
                      {customer.tierDisplay}
                    </Badge>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium text-gray-500">Hành vi</Label>
                  <div>
                    <Badge className={`${getBehaviorColor(customer.currentBehavior?.behaviorType)} font-medium hover:bg-inherit hover:text-inherit`}>
                      {customer.behaviorDisplay}
                    </Badge>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium text-gray-500">Trạng thái</Label>
                  <div>
                    <Badge className={`${getStatusColor(customer.currentBehavior?.isActive)} font-medium hover:bg-inherit hover:text-inherit`}>
                      {customer.statusDisplay}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>

            {/* Revenue Statistics */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900">Thống kê doanh thu</h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg">
                  <div className="p-2 bg-green-100 rounded-full">
                    <IconCurrencyDollar size={20} className="text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Tổng doanh thu</p>
                    <p className="text-lg font-semibold text-green-600">{customer.formattedRevenue}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg">
                  <div className="p-2 bg-blue-100 rounded-full">
                    <IconShoppingCart size={20} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Số đơn hàng</p>
                    <p className="text-lg font-semibold text-blue-600">{customer.totalOrders}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-4 bg-purple-50 rounded-lg">
                  <div className="p-2 bg-purple-100 rounded-full">
                    <IconTrendingUp size={20} className="text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">TB/đơn hàng</p>
                    <p className="text-lg font-semibold text-purple-600">{customer.formattedAverageRevenue}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Timeline Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900">Thời gian</h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="p-2 bg-gray-100 rounded-full">
                    <IconCalendar size={16} className="text-gray-600" />
                  </div>
                  <div className="flex-1">
                    <Label className="text-xs font-medium text-gray-500">Ngày tham gia</Label>
                    <p className="text-sm text-gray-900">{createdDate}</p>
                    <p className="text-xs text-gray-500">{customer.lifetimeDaysDisplay}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="p-2 bg-orange-100 rounded-full">
                    <IconShoppingCart size={16} className="text-orange-600" />
                  </div>
                  <div className="flex-1">
                    <Label className="text-xs font-medium text-gray-500">Đơn hàng cuối</Label>
                    <p className="text-sm text-gray-900">{lastOrderDate}</p>
                    <p className="text-xs text-gray-500">{customer.daysSinceLastOrderDisplay}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </DialogBody>

        {/* Action Buttons */}
        <DialogFooter>
          <div className="flex justify-between items-center w-full">
            <div className="flex space-x-2">
              <Button
                variant="outline"
                onClick={() => onViewOrders?.(customer)}
                className="text-blue-600 border-blue-200 hover:bg-blue-50 hidden"
              >
                Xem đơn hàng
              </Button>
            </div>

            <div className="flex space-x-2">
              <Button
                variant="outline"
                onClick={() => onEdit?.(customer)}
              >
                Chỉnh sửa
              </Button>
              <Button
                variant="destructive"
                onClick={() => onDelete?.(customer)}
              >
                Xóa khách hàng
              </Button>
            </div>
          </div>
        </DialogFooter>
      </DialogContent>
    </NonModalDialog>
  );
};

export default CustomerDetailModal;
