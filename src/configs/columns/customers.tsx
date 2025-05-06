import type { TColumnsTable } from '@/components/react-table-grid-custom/types';

export const columnTableCustomers = (): TColumnsTable<any> => {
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
