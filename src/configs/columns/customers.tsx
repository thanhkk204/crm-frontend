import type { TColumnsTable } from '@/components/react-table-grid-custom/types';
import { renderGroupHeaderColumns } from './default';

export const columnTableCustomers = (): TColumnsTable<any> => {
  return [
    {
      name: 'Địa chỉ',
      key: 'name',
    },

    {
      name: 'Địa chỉ',
      key: 'Địa chỉ',
    },

    {
      name: 'Điện Thoại',
      key: 'Điện Thoại',
    },

    {
      name: 'Email',
      key: 'Email',
    },

    {
      name: 'Người phụ trách',
      key: 'Người phụ trách',
    },

    {
      name: 'SĐT Người Phụ Trách',
      key: 'SĐT Người Phụ Trách',
    },

    {
      name: 'Email Người Phụ Trách',
      key: 'Email Người Phụ Trách',
    },

    {
      name: 'Nhóm khách hàng',
      key: 'Nhóm khách hàng',
    },

    {
      name: 'Nguồn khách hàng',
      key: 'Nguồn khách hàng',
    },

    {
      name: 'Thời gian',
      key: 'Thời gian',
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
