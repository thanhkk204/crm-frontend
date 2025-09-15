/* eslint-disable style/indent */
import type { Column } from 'react-data-grid';
import type { CustomerDisplayData } from '@/hooks/customers/use-customer-data';
import Link from 'next/link';
import { BsEye, BsFillTelephoneFill } from 'react-icons/bs';

// import { CustomerBehaviorType } from '@/generated/graphql';

import { FiMail } from 'react-icons/fi';
import ButtonCustom from '@/components/core-ui/button-custom';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/shadcn-ui/avatar';
import { Badge } from '@/components/shadcn-ui/badge';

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
      return 'bg-cyan-100 text-cyan-800 hover:!bg-cyan-100';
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
// const getBehaviorColor = (behaviorType?: CustomerBehaviorType): string => {
//   switch (behaviorType) {
//     case CustomerBehaviorType.NEW_CUSTOMER:
//       return 'bg-blue-100 text-blue-800';
//     case CustomerBehaviorType.RETAINED_CUSTOMER:
//       return 'bg-green-100 text-green-800';
//     case CustomerBehaviorType.GROWING_CUSTOMER:
//       return 'bg-purple-100 text-purple-800';
//     case CustomerBehaviorType.RETURNING_CUSTOMER:
//       return 'bg-indigo-100 text-indigo-800';
//     case CustomerBehaviorType.CHURNED_CUSTOMER:
//       return 'bg-red-100 text-red-800';
//     default:
//       return 'bg-gray-100 text-gray-600';
//   }
// };

// Helper function to get status color
const getStatusColor = (isActive?: boolean): string => {
  return isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';
};

export const createCustomerTableColumns = (
  actions: CustomerTableActions,
): Column<CustomerDisplayData>[] => [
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
              <span className="text-sm text-gray-500">{row.primaryEmail}</span>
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
            {row.primaryPhoneNumber && <span>{row.primaryPhoneNumber}</span>}
            {!row.primaryPhoneNumber && <span>Chưa có số điện thoại</span>}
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

    // Products Column
    {
      key: 'products',
      name: 'Sản phẩm đã mua',
      width: 220,
      renderCell: ({ row }) => {
        if (!row.products || row.products.length === 0) {
          return <span className="text-gray-400">Chưa có</span>;
        }
        return (
          <span className="text-gray-900">
            {row.products.map((p: any) => p.name).join(', ')}
          </span>
        );
      },
    },

    // Birthday Column
    {
      key: 'birthday',
      name: 'Sinh nhật',
      width: 120,
      renderCell: ({ row }) => {
        if (!row.birthday) {
          return <span className="text-gray-400">-</span>;
        }
        const date = new Date(row.birthday).toLocaleDateString('vi-VN');
        return <span>{date}</span>;
      },
    },

    // First Order Column
    {
      key: 'firstOrder',
      name: 'Mua đầu tiên',
      width: 140,
      renderCell: ({ row }) => {
        if (!row.firstOrderDate) {
          return <span className="text-gray-400">-</span>;
        }
        const date = new Date(row.firstOrderDate).toLocaleDateString('vi-VN');
        return <span>{date}</span>;
      },
    },

    // Address Column
    {
      key: 'address',
      name: 'Địa chỉ',
      width: 220,
      renderCell: ({ row }) => {
        return <span>{row.fullAddress || row.address || 'Chưa có'}</span>;
      },
    },

    // Tier Column
    {
      key: 'tier',
      name: 'Hạng',
      width: 120,
      renderCell: ({ row }) => {
        // Now tierDisplay is a string, not an object
        return (
          <Badge
            className={`${getTierColor(row.tierDisplay)} font-medium`}
          >
            {row.tierDisplay || 'Chưa phân hạng'}
          </Badge>
        );
      },
    },

    // Behavior Column
    // {
    //   key: 'behavior',
    //   name: 'Hành vi',
    //   width: 140,
    //   renderCell: ({ row }) => {
    //     const behavior = row.currentBehavior;
    //     return (
    //       <Badge className={`${getBehaviorColor(behavior?.behaviorType)} font-medium hover:bg-inherit hover:text-inherit`}>
    //         {row.behaviorDisplay}
    //       </Badge>
    //     );
    //   },
    // },

    // Status Column
    {
      key: 'status',
      name: 'Trạng thái',
      width: 120,
      renderCell: ({ row }) => {
        return (
          <Badge
            className={`${getStatusColor(row.statusDisplay === 'Hoạt động')} font-medium hover:!bg-inherit hover:!text-inherit`}
          >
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
        const phone = row.primaryPhoneNumber;
        const email = row.primaryEmail;
        const phoneLink = phone ? `tel:${phone}` : '#';
        const mailLink = email ? `mailto:${email}` : '#';

        return (
          <div className="flex items-center justify-center gap-1">
            <ButtonCustom
              variant="solid"
              color="blue"
              className="p-1 h-8 w-8"
              onClick={() => actions.onView?.(row)}
              title="Xem chi tiết"
            >
              <BsEye size={14} />
            </ButtonCustom>
            <ButtonCustom
              variant="solid"
              color="green"
              className="p-1 h-8 w-8"
              onClick={() => actions.onCall?.(row.primaryPhoneNumber || '')}
              title="Gọi điện"
            >
              <Link
                href={phoneLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                <BsFillTelephoneFill size={14} />
              </Link>
            </ButtonCustom>
            <ButtonCustom
              variant="solid"
              color="purple"
              className="p-1 h-8 w-8"
              onClick={() => actions.onMail?.(row.primaryEmail || '')}
              title="Gửi email"
            >
              <Link
                href={mailLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FiMail size={14} />
              </Link>
            </ButtonCustom>
          </div>
        );
      },
    },
  ];

// Backward compatible export with default empty actions
export const customerTableColumns = createCustomerTableColumns({});
