import type { TColumnsTable } from '@/components/react-table-grid-custom/types';
import { AiOutlineTool } from 'react-icons/ai';
import { PiTrashSimple } from 'react-icons/pi';
import { Badge } from '@/components/shadcn-ui/badge';
import LinkLanguage from '@/components/ui/link-language';
import { routerPath } from '@/configs/router-path';
import { formatDate } from '@/utils/date/date';
import { renderGroupHeaderColumns } from './default';

export const columnTableCustomers = (): TColumnsTable<any> => {
  return [
    {
      name: 'Khách hàng',
      key: 'name',
      sortable: true,
      renderCell: ({ row }) => {
        const name = row.name;
        if (!name) {
          return '';
        }
        return `${name.firstName} ${name.lastName || ''}`;
      },
    },

    {
      name: 'Địa chỉ',
      key: 'city',
      sortable: true,
    },

    {
      name: 'Điện Thoại',
      key: 'phones',
      sortable: true,
      renderCell: ({ row }) => {
        const phones = row.phones;
        if (!phones) {
          return '';
        }
        return phones.primaryPhoneNumber || '';
      },
    },

    {
      name: 'Email',
      key: 'emails',
      sortable: true,
      renderCell: ({ row }) => {
        const emails = row.emails;
        if (!emails) {
          return '';
        }
        return emails.primaryEmail || '';
      },
    },

    {
      name: 'Người phụ trách',
      key: 'createdBy',
      sortable: true,
      renderCell: ({ row }) => {
        const createdBy = row.createdBy;
        if (!createdBy) {
          return '';
        }
        return createdBy.name || '';
      },
    },

    {
      name: 'SĐT Người Phụ Trách',
      key: 'createdBy.context.phone',
      sortable: true,
      renderCell: ({ row }) => {
        const createdBy = row.createdBy;
        if (!createdBy) {
          return '';
        }
        return createdBy.context?.phone || '';
      },
    },

    {
      name: 'Email Người Phụ Trách',
      key: 'createdBy.context.email',
      sortable: true,
      renderCell: ({ row }) => {
        const createdBy = row.createdBy;
        if (!createdBy) {
          return '';
        }
        return createdBy.context?.email || '';
      },
    },

    {
      name: 'Nhóm khách hàng',
      key: 'type',
      renderCell: ({ row }) => {
        if (!row.type) {
          return null;
        }
        return (
          <Badge style={{ backgroundColor: row.type.color }}>
            {row.type.name}
          </Badge>
        );
      },
    },

    {
      name: 'Nguồn khách hàng',
      key: 'source',
      sortable: true,
    },

    {
      name: 'Thời gian',
      key: 'createdAt',
      sortable: true,
      renderCell: ({ row }) =>
        row.createdAt ? formatDate(new Date(row.createdAt)) : '',
    },
  ];
};

export const testChildColumns = ['Cũ', 'Mới'];
export const testChildColumnsBill = ['Khách lẻ', 'Có TT'];
export const testChildColumnsBehavior = ['C1', 'C2', 'C3', 'C4', 'C5'];

export const testDateColumns = [
  'Tháng 01/ 2025',
  'Tháng 02/ 2025',
  'Tháng 03/ 2025',
  'Tháng 04/ 2025',
  'Tháng 05/ 2025',
  'Tháng 06/ 2025',
];

export const columnsTableGenSales = (): TColumnsTable<any> => {
  return [
    {
      key: 'Hạng',
      name: 'Hạng',
      headerCellClass: 'text-center padding_block_start--none',
      width: 80,
      minWidth: 80,
    },
    ...renderGroupHeaderColumns<any>(testDateColumns, testChildColumns),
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
    ...renderGroupHeaderColumns<any>(testDateColumns, testChildColumnsBill),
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
    ...renderGroupHeaderColumns<any>(testDateColumns, testChildColumnsBehavior),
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

export const columnTableCustomersCare = (): TColumnsTable<any> => {
  return [
    {
      name: 'Tên',
      key: 'name',
      renderCell: ({ row }) => {
        return (
          <LinkLanguage
            className="text-primary"
            href={`${routerPath.customerCareTicket}/${row.id}`}
          >
            {row.name}
          </LinkLanguage>
        );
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
