import type { TColumnsTable } from '@/components/react-table-grid-custom/types';
import type { RevenueByDateDto, SalePerformance } from '@/generated/graphql';
import ActionEye from '@/components/table-actions/action-eye';
import ActionWapper from '@/components/table-actions/action-wapper';
import BadgeStatus from '@/components/ui/badge-status';
import { formatDate } from '@/utils/date/date';
import { joinFullName, numberMoneyVND } from '@/utils/functions';

export const columnTableRevenueDetail = (): TColumnsTable<RevenueByDateDto> => {
  return [
    {
      name: 'Ngày',
      key: 'date',
      renderCell: ({ row: { date } }) => {
        return formatDate(date);
      },
    },
    {
      name: 'Doanh số',
      key: 'revenue',
      renderCell: ({ row: { revenue } }) => {
        return numberMoneyVND(revenue ?? 0);
      },
    },
    {
      name: 'Số đơn',
      key: 'orders',
      renderCell: ({ row: { orders } }) => {
        return numberMoneyVND(orders ?? 0);
      },
    },
    {
      name: 'GTB',
      key: 'averageTotal',
      renderCell: ({ row: { averageTotal } }) => {
        return `${averageTotal ?? 0} đ`;
      },
    },
    {
      name: 'Tỷ lệ TT',
      key: 'averageConversionRate',
      renderCell: ({ row: { averageConversionRate } }) => {
        return (
          <BadgeStatus className="bg-green-100 text-green-700 border-green-200 w-fit">
            {averageConversionRate ?? 0}
          </BadgeStatus>
        );
      },
    },
    {
      name: 'Thao tác',
      key: 'action',
      renderCell: ({ row }) => {
        return (
          <ActionWapper>
            <ActionEye values={row} />
          </ActionWapper>
        );
      },
    },
  ];
};

export const columnTablePerfomance = (): TColumnsTable<SalePerformance> => {
  return [
    {
      name: 'Sales',
      key: 'sales',
      renderCell: ({ row: { firstName, lastName } }) => {
        return joinFullName({ name: { firstName, lastName } });
      },
    },
    {
      name: 'Team',
      key: 'team',
      renderCell: ({ row: { teamName } }) => {
        return teamName ?? '-';
      },
    },
    {
      name: 'Lead được giao',
      key: 'leadCount',
      renderCell: ({ row: { leadCount } }) => {
        return numberMoneyVND(leadCount ?? 0);
      },
    },
    {
      name: 'Đơn chốt',
      key: 'orderCount',
      renderCell: ({ row: { orderCount } }) => {
        return numberMoneyVND(orderCount ?? 0);
      },
    },
    {
      name: 'Tỷ lệ chốt',
      key: 'completedOrderCount',
      renderCell: ({ row: { completedOrderCount } }) => {
        return numberMoneyVND(completedOrderCount ?? 0);
      },
    },
    {
      name: 'Doanh số',
      key: 'totalRevenue',
      renderCell: ({ row: { totalRevenue } }) => {
        return numberMoneyVND(totalRevenue ?? 0);
      },
    },
    {
      name: 'Nguồn Lead',
      key: 'source',
      renderCell: () => {
        return (
          <div className="text-sm space-y-1">
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
              <span>Zalo: 20</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
              <span>FB: 12</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-2 h-2 bg-gray-500 rounded-full"></span>
              <span>Manual: 6</span>
            </div>
          </div>
        );
      },
    },
    {
      name: 'Thao tác',
      key: 'action',
      renderCell: ({ row }) => {
        return (
          <ActionWapper>
            <ActionEye values={row} />
          </ActionWapper>
        );
      },
    },
  ];
};
