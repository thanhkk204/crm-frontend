import type { TColumnsTable } from '@/components/react-table-grid-custom/types';
import LinkLanguage from '@/components/ui/link-language';
import { routerPath } from '@/configs/router-path';
import { AiOutlineTool } from 'react-icons/ai';
import { PiTrashSimple } from 'react-icons/pi';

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

export const columnTableCustomersCare = (): TColumnsTable<any> => {
  return [
    {
      name: 'Tên',
      key: 'name',
      renderCell: ({ row }) => {
        return <LinkLanguage className="text-primary" href={`${routerPath.customerCareTicket}/${row.id}`}>{row.name}</LinkLanguage>;
      },
    },
    {
      name: 'Mã chăm sóc',
      key: 'careCode',
    },
    {
      name: 'Tổng giá trị đã mua',
      key: 'totalValue',
    },
    {
      name: 'Số lần mua hàng',
      key: 'purchaseCount',
    },
    {
      name: 'Số lượng sản phẩm đã mua',
      key: 'productQuantity',
    },
    {
      name: 'Giá trị trung bình',
      key: 'averageValue',
    },
    {
      name: 'Loại sản phẩm mua nhiều nhất',
      key: 'mostPurchasedProduct',
    },
    {
      name: 'Xếp hạng khách hàng',
      key: 'customerRank',
    },
  ];
};

export const columnTableCustomersCareTicket = (): TColumnsTable<any> => {
  return [
    {
      name: 'Giao dịch gần nhất',
      key: 'lastTransaction',
    },
    {
      name: 'Tên sản phẩm/ dịch vụ',
      key: 'productOrServiceName',
    },
    {
      name: 'Chu kì mua hàng',
      key: 'purchaseCycle',
    },
    {
      name: 'Dự kiến thời gian mua hàng tiếp theo',
      key: 'nextPurchasePrediction',
    },
    {
      name: 'Ngày chăm sóc gần nhất',
      key: 'lastCareDate',
    },
    {
      name: 'Mức độ phản hồi',
      key: 'responseLevel',
    },
    {
      name: 'Ghi chú đặc biệt',
      key: 'specialNotes',
    },
    {
      name: 'Sản phẩm đề xuất thêm',
      key: 'additionalProductRecommendations',
    },
    {
      name: 'Thao tác',
      key: 'action',
      renderCell: () => {
        return (
          <div className="flex items-center gap-2 justify-center">
            <div className="cursor-pointer">
              <AiOutlineTool size={20} />
            </div>
            <div className="cursor-pointer">
              <PiTrashSimple size={20} />
            </div>
          </div>
        );
      },
    },
  ];
};
