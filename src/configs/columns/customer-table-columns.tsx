/* eslint-disable style/indent */
import type { CustomerDisplayData } from '@/hooks/customers/use-customer-data';
import type { Column } from 'react-data-grid';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/shadcn-ui/avatar';
import { Badge } from '@/components/shadcn-ui/badge';
import { Button } from '@/components/shadcn-ui/button';

import { CustomerBehaviorType } from '@/generated/graphql';

import { BsEye, BsFillTelephoneFill } from 'react-icons/bs';
import { FiMail } from 'react-icons/fi';

// Type for action handlers
export type CustomerTableActions = {
  onView?: (customer: CustomerDisplayData) => void;
  onCall?: (phone: string) => void;
  onMail?: (email: string) => void;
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

export const createCustomerTableColumns = (actions: CustomerTableActions): Column<CustomerDisplayData>[] => [
  // Customer Info Column
  {
    key: 'customer',
    name: 'Khách hàng',
    width: 280,
    renderCell: ({ row }) => {
      const initials = row.fullName
        .split(' ')
        .map((n: string) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);

      return (
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            {row.avatarUrl
              ? (
                <AvatarImage src={row.avatarUrl} alt={row.fullName} />
              )
              : null}
            <AvatarFallback className="bg-blue-100 text-blue-800 font-medium">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="font-medium text-gray-900">{row.fullName}</span>
            <span className="text-sm text-gray-500">{row.email}</span>

          </div>
        </div>
      );
    },
  },

  // Phone Column
  {
    key: 'phone',
    name: 'Điện thoại',
    width: 160,
    renderCell: ({ row }) => {
      return (
        <div className="flex items-center">

          {row.phone && (
            <span>{row.phone}</span>
          )}
          {!row.phone && (
            <span>Chưa có số điện thoại</span>
          )}
        </div>
      );
    },
  },

  // Company Column
  {
    key: 'company',
    name: 'Công ty',
    width: 200,
    renderCell: ({ row }) => {
      return (
        <div className="flex flex-col">
          <span className="font-medium text-gray-900">
            {row.companyName || 'Chưa có thông tin'}
          </span>
          {row.jobTitle && (
            <span className="text-sm text-gray-500">{row.jobTitle}</span>
          )}
          {row.city && (
            <span className="text-xs text-gray-400">{row.city}</span>
          )}
        </div>
      );
    },
  },

  // Tier Column
  {
    key: 'tier',
    name: 'Hạng',
    width: 120,
    renderCell: ({ row }) => {
      const tier = row.currentTier;
      return (
        <Badge className={`${getTierColor(tier?.displayName)} font-medium hover:bg-inherit hover:text-inherit`}>
          {tier?.displayName || 'Chưa phân hạng'}
        </Badge>
      );
    },
  },

  // Behavior Column
  {
    key: 'behavior',
    name: 'Hành vi',
    width: 140,
    renderCell: ({ row }) => {
      const behavior = row.currentBehavior;
      return (
        <Badge className={`${getBehaviorColor(behavior?.behaviorType)} font-medium hover:bg-inherit hover:text-inherit`}>
          {row.behaviorDisplay}
        </Badge>
      );
    },
  },

  // Status Column
  {
    key: 'status',
    name: 'Trạng thái',
    width: 120,
    renderCell: ({ row }) => {
      const isActive = row.currentBehavior?.isActive;
      return (
        <Badge className={`${getStatusColor(isActive)} font-medium hover:bg-inherit hover:text-inherit`}>
          {row.statusDisplay}
        </Badge>
      );
    },
  },

  // Revenue Column
  {
    key: 'revenue',
    name: 'Doanh thu',
    width: 160,
    renderCell: ({ row }) => {
      return (
        <div className="flex flex-col">
          <span className="font-medium text-gray-900">
            {row.formattedRevenue}
          </span>
          <span className="text-sm text-gray-500">
            {row.totalOrders}
            {' '}
            đơn hàng
          </span>
          <span className="text-xs text-gray-400">
            TB:
            {' '}
            {row.formattedAverageRevenue}
          </span>
        </div>
      );
    },
  },

  // Last Order Column
  {
    key: 'lastOrder',
    name: 'Đơn hàng cuối',
    width: 140,
    renderCell: ({ row }) => {
      const lastOrderDate = row.lastOrderDate
        ? new Date(row.lastOrderDate).toLocaleDateString('vi-VN')
        : 'Chưa có đơn hàng';

      return (
        <div className="flex flex-col">
          <span className="font-medium text-gray-900">{lastOrderDate}</span>
          <span className="text-sm text-gray-500">
            {row.daysSinceLastOrderDisplay}
          </span>
        </div>
      );
    },
  },

  // Customer Lifetime Column
  {
    key: 'lifetime',
    name: 'Thời gian KH',
    width: 140,
    renderCell: ({ row }) => {
      const createdDate = new Date(row.createdAt).toLocaleDateString('vi-VN');

      return (
        <div className="flex flex-col">
          <span className="font-medium text-gray-900">{createdDate}</span>
          <span className="text-sm text-gray-500">
            {row.lifetimeDaysDisplay}
          </span>
        </div>
      );
    },
  },

  // Actions Column
  {
    key: 'actions',
    name: 'Thao tác',
    width: 140,
    renderCell: ({ row }) => {
      const phoneLink = row.phone ? `tel:${row.phone}` : '#';
      const mailLink = row.email ? `mailto:${row.email}` : '#';

      return (
        <div className="flex items-center justify-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="p-1 h-8 w-8 bg-blue-500 text-white"
            onClick={() => actions.onView?.(row)}
            title="Xem chi tiết"
          >
            <BsEye size={14} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="p-1 h-8 w-8 bg-green-500 text-white"
            onClick={() => actions.onCall?.(row.phone || '')}
            title="Gọi điện"
            asChild // Render as a link
          >
            <a href={phoneLink}>
              <BsFillTelephoneFill size={14} />
            </a>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="p-1 h-8 w-8 bg-purple-500 text-white"
            onClick={() => actions.onMail?.(row.email || '')}
            title="Gửi email"
            asChild // Render as a link
          >
            <a href={mailLink}>
              <FiMail size={14} />
            </a>
          </Button>
        </div>
      );
    },
  },
];

// Backward compatible export with default empty actions
export const customerTableColumns = createCustomerTableColumns({});
