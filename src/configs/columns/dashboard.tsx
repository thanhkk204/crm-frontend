import type { TColumnsTable } from '@/components/react-table-grid-custom/types';
import type { TColumnTableDashboardLead } from '@/types/columns';
import { numberMoneyVND } from '@/utils/functions';
import { hiddenColumns } from './default';

export const columnTableDashboardLead = ({
  hiddenSatisfaction,
}: TColumnTableDashboardLead): TColumnsTable<any> => {
  return [
    { name: 'Saler', key: 'saler' },
    { name: 'Chi nhánh', key: 'Chi nhánh' },
    { name: 'Phòng ban', key: 'Phòng ban' },
    { name: 'Đội nhóm', key: 'Đội nhóm' },
    { name: 'Tổng lead', key: 'Tổng lead' },
    { name: 'Tỷ lệ chốt sale', key: 'Tỷ lệ chốt sale' },
    ...hiddenColumns<any>({
      name: 'Tỷ lệ hài lòng',
      key: 'Tỷ lệ hài lòng',
      hidden: hiddenSatisfaction,
    }),
  ];
};

export const columnTableDashboardProduct = (): TColumnsTable<any> => {
  return [
    { name: 'Tên sản phẩm', key: 'name' },
    {
      name: 'Số lượng bán',
      key: 'count',
      renderCell: ({ row: { count } }) => {
        return numberMoneyVND(count);
      },
    },
    {
      name: 'Tổng doanh số',
      key: 'total',
      renderCell: ({ row: { total } }) => {
        return numberMoneyVND(total);
      },
    },
    {
      name: 'Tỷ lệ',
      key: 'rate',
      renderCell: ({ row: { rate } }) => `${rate}%`,
    },
  ];
};

export const columnTableDashboardNotPaying = (): TColumnsTable<any> => {
  return [
    {
      key: 'Tên khách hàng',
      name: 'Tên khách hàng',
    },
    {
      key: 'Người phụ trách',
      name: 'Người phụ trách',
    },
    {
      key: 'Thời gian trễ',
      name: 'Thời gian trễ',
    },
    {
      key: 'Trạng thái khách hàng',
      name: 'Trạng thái khách hàng',
    },
  ];
};

export const columnTableDashboardProductSales = (): TColumnsTable<any> => {
  return [
    { name: 'Khách hàng', key: 'nam11e' },
    { name: 'Tên sản phẩm', key: 'name' },
    {
      name: 'Số đơn',
      key: 'count',
      renderCell: ({ row: { count } }) => {
        return numberMoneyVND(count);
      },
    },
    {
      name: 'Doanh thu',
      key: 'total',
      renderCell: ({ row: { total } }) => {
        return numberMoneyVND(total);
      },
    },
    {
      name: 'Phân loại',
      key: 'rate',
      renderCell: ({ row: { rate } }) => `${rate}%`,
    },
  ];
};

export const columnTableDashboardRankSaler = (): TColumnsTable<any> => {
  return [
    { name: 'Saler', key: 'saler' },
    { name: 'Chi nhánh', key: 'Chi nhánh' },
    { name: 'Phòng ban', key: 'Phòng ban' },
    { name: 'Đội nhóm', key: 'Đội nhóm' },
    { name: 'Doanh số', key: 'Doanh số' },
    { name: 'Tỷ lệ chốt sale', key: 'Tỷ lệ chốt sale' },
  ];
};

export const columnTableDashboardPrivateJob = (): TColumnsTable<any> => {
  return [
    { name: 'Nội dung', key: 'Nội dung' },
    { name: 'Ngày tạo', key: 'Ngày tạo' },
    { name: 'Ngày thực hiện', key: 'Ngày thực hiện' },
    { name: 'Trạng thái hoàn thành', key: 'Trạng thái hoàn thành' },
  ];
};

export const columnTableDashboardDeliverEmployee = (): TColumnsTable<any> => {
  return [
    { name: 'Note', key: 'Note' },
    { name: 'Ngày tạo', key: 'Ngày tạo' },
    { name: 'Trạng thái hoàn thành', key: 'Trạng thái hoàn thành' },
    { name: 'Người gán', key: 'Người gán' },
    { name: 'Người thực hiện', key: 'Người thực hiện' },
  ];
};

export const columnTableDashboardTopSaler = (): TColumnsTable<any> => {
  return [
    { name: 'Saler', key: 'saler' },
    { name: 'Doanh thu', key: 'Doanh thu' },
    { name: 'Số đơn', key: 'Số đơn' },
    { name: 'Tỷ lệ chốt', key: 'Tỷ lệ chốt' },
  ];
};
