import type { TColumnsTable } from '@/components/react-table-grid-custom/types';
import { Badge } from '@/components/shadcn-ui/badge';
import { formatDate } from '@/utils/date';
import { renderGroupHeaderColumns } from './default';

export const columnTableCustomers = (): TColumnsTable<any> => {
  return [
    {
      name: 'Khách hàng',
      key: 'fullName',
      sortable: true,
    },

    {
      name: 'Địa chỉ',
      key: 'address',
      sortable: true,
    },

    {
      name: 'Điện Thoại',
      key: 'phoneNumber',
      sortable: true,
    },

    {
      name: 'Email',
      key: 'email',
      sortable: true,
    },

    {
      name: 'Người phụ trách',
      key: 'supportName',
      sortable: true,
    },

    {
      name: 'SĐT Người Phụ Trách',
      key: 'supportPhone',
      sortable: true,
    },

    {
      name: 'Email Người Phụ Trách',
      key: 'supportEmail',
      sortable: true,
    },

    {
      name: 'Nhóm khách hàng',
      key: 'wwww',
      renderCell: ({ row: { type } }) => {
        return <Badge style={{ backgroundColor: type?.color }}>{type?.text}</Badge>;
      },
    },

    {
      name: 'Nguồn khách hàng',
      key: 'source',
      sortable: true,
    },

    {
      name: 'Thời gian',
      key: 'date',
      sortable: true,
      renderCell: ({ row: { date } }) => formatDate(date),
    },
  ];
};

export const testChildColumns = ['Cũ', 'Mới'];
export const testChildColumnsBill = ['Khách lẻ', 'Có TT'];
export const testChildColumnsBehavior = ['C1', 'C2', 'C3', 'C4', 'C5'];

export const testDateColumns = ['Tháng 01/ 2025', 'Tháng 02/ 2025', 'Tháng 03/ 2025', 'Tháng 04/ 2025', 'Tháng 05/ 2025', 'Tháng 06/ 2025'];

export const columnsTableGenSales = (): TColumnsTable<any> => {
  return [
    {
      key: 'Hạng',
      name: 'Hạng',
      headerCellClass: 'text-center padding_block_start--none',
      width: 80,
      minWidth: 80,
    },
    ...(renderGroupHeaderColumns<any>(testDateColumns, testChildColumns)),
  ];
};

export const columnsTableGenBill = (): TColumnsTable<any> => {
  return [
    {
      key: 'Hạng',
      name: 'Hạng',
      headerCellClass: 'text-center padding_block_start--none',
      width: 80,
      minWidth: 80,
    },
    ...(renderGroupHeaderColumns<any>(testDateColumns, testChildColumnsBill)),
  ];
};

export const columnsTableGenBehavior = (): TColumnsTable<any> => {
  return [
    {
      key: 'Tình trạng',
      name: 'Tình trạng',
      headerCellClass: 'text-center padding_block_start--none',
      width: 100,
      minWidth: 100,
    },
    ...(renderGroupHeaderColumns<any>(testDateColumns, testChildColumnsBehavior)),
  ];
};

export const columnsTableStopService = (): TColumnsTable<any> => {
  return [
    {
      name: 'Khách hàng',
      key: 'name',
    },

    {
      name: 'Địa chỉ',
      key: 'Địa chỉ',
    },

    {
      name: 'Số điện thoại',
      key: 'Số điện thoại',
    },

    {
      name: 'Email',
      key: 'Email',
    },

    {
      name: 'Trạng thái',
      key: 'Trạng thái',
    },

    {
      name: 'Thao tác',
      key: 'Thao tác',
    },
  ];
};

export const columnsTableCustomerTypePurchased = (): TColumnsTable<any> => {
  return [
    {
      key: 'Khách hàng',
      name: 'Khách hàng',
    },
    {
      key: 'Mã chăm sóc',
      name: 'Mã chăm sóc',
    },
    {
      key: 'Tổng giá trị đã mua',
      name: 'Tổng giá trị đã mua',
    },
    {
      key: 'Note',
      name: 'Note',
    },
    {
      key: 'Xếp hạng khách hàng',
      name: 'Xếp hạng khách hàng',
    },
    {
      key: 'Loại sản phẩm mua nhiều nhất',
      name: 'Loại sản phẩm mua nhiều nhất',
    },

    {
      key: 'Thời gian',
      name: 'Thời gian',
    },
  ];
};
