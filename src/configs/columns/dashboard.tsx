import type { TColumnsTable } from '@/components/react-table-grid-custom/types';
import { numberMoneyVND } from '@/utils/functions';

export const columnTableDashboardLead = (): TColumnsTable<any> => {
  return [{ name: 'Saler', key: 'saler' }, { name: 'Chi nhánh', key: 'Chi nhánh' }, { name: 'Phòng ban', key: 'Phòng ban' }, { name: 'Đội nhóm', key: 'Đội nhóm' }, { name: 'Tổng lead', key: 'Tổng lead' }, { name: 'Tỷ lệ chốt sale', key: 'Tỷ lệ chốt sale' }, { name: 'Tỷ lệ hài lòng', key: 'Tỷ lệ hài lòng' }];
};

export const columnTableDashboardProduct = (): TColumnsTable<any> => {
  return [{ name: 'Tên sản phẩm', key: 'name' }, { name: 'Số lượng bán', key: 'count', renderCell: ({ row: { count } }) => {
    return numberMoneyVND(count);
  } }, { name: 'Tổng doanh số', key: 'total', renderCell: ({ row: { total } }) => {
    return numberMoneyVND(total);
  } }, { name: 'Tỷ lệ', key: 'rate', renderCell: ({ row: { rate } }) => `${rate}%` }];
};
