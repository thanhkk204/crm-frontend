/* eslint-disable react-hooks/exhaustive-deps */
'use client';
import type { ExcelColumn } from '@/utils/exportToExcel';
import type { FC } from 'react';
import type { Column } from 'react-data-grid';
import OrderCreationModal from '@/components/order-management/order-creation-modal';
import OrderDetailDialog from '@/components/order-management/order-detail-dialog';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Button } from '@/components/shadcn-ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/shadcn-ui/dropdown-menu';
import { Input } from '@/components/shadcn-ui/input';
import { useFindManyOrderQuery } from '@/generated/graphql';
import {
  ORDER_STATE_LABELS,
  OrderState,
  PAYMENT_METHOD_LABELS,
  PaymentMethod,
} from '@/types/order';
import { exportToExcel } from '@/utils/exportToExcel';
import { debounce, get } from 'lodash-es';
import { Check, Clock, Download, Eye, Plus, Send } from 'lucide-react';
import React, { useCallback, useMemo, useState } from 'react';
import { toast } from 'sonner';
import * as XLSX from 'xlsx';

type Order = {
  id: string;
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  product: string;
  totalAmount: string;
  status: OrderState;
  paymentStatus: PaymentMethod;
  orderDate: string;
  dueDate: string;
  note: string;
};

const statusColorMap: { [key: string]: string } = {
  [OrderState.CONFIRMED]: 'bg-blue-100 text-blue-600',
  [OrderState.PENDING]: 'bg-yellow-100 text-yellow-600',
  [OrderState.DRAFT]: 'bg-gray-100 text-gray-600',
  [PaymentMethod.CASH]: 'bg-green-100 text-green-600',
  [PaymentMethod.BANK_TRANSFER]: 'bg-green-100 text-green-600',
  [PaymentMethod.INSTALLMENT]: 'bg-green-100 text-green-600',
  [PaymentMethod.MOMO]: 'bg-green-100 text-green-600',
  [PaymentMethod.CUSTOM]: 'bg-green-100 text-green-600',
  Overdue: 'bg-red-100 text-red-600',
};

const OrderListTab: FC = () => {
  const [selectedRows, setSelectedRows] = useState<Set<string>>(
    () => new Set(),
  );
  const [isModalAddOpen, setIsModalAddOpen] = useState(false);
  const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('Tất cả trạng thái');
  const [paymentStatusFilter, setPaymentStatusFilter] = useState<string>(
    'Tình trạng thanh toán',
  );
  const [timeFilter, setTimeFilter] = useState<string>('Thời gian');

  const { data, loading, error, refetch } = useFindManyOrderQuery();

  const orders: Order[] = useMemo(() => {
    const orderEdges = data?.orders?.edges;
    if (!orderEdges) {
      return [];
    }

    return orderEdges
      .map((edge) => {
        if (!edge?.node) {
          return null;
        }
        const { node } = edge;
        const productItems
          = node.productOrders?.edges
            ?.map(e => e?.node?.product?.name)
            .filter(Boolean)
            .join(', ') || '-';

        return {
          id: node.id,
          orderNumber: node.orderNumber ?? '-',
          customerName:
            `${node.person?.name?.firstName ?? ''} ${node.person?.name?.lastName ?? ''}`.trim(),
          customerPhone: node.person?.phones?.primaryPhoneNumber ?? '-',
          customerEmail: node.person?.emails?.primaryEmail ?? '-',
          product: productItems,
          totalAmount: new Intl.NumberFormat('vi-VN', {
            style: 'currency',
            currency: 'VND',
          }).format(node.totalAmount ?? 0),
          status: node.state ?? OrderState.DRAFT,
          paymentStatus: node.paymentMethod ?? PaymentMethod.CUSTOM,
          orderDate: node.orderDate
            ? new Date(node.orderDate).toLocaleDateString('vi-VN')
            : '-',
          dueDate: node.dueDate
            ? new Date(node.dueDate).toLocaleDateString('vi-VN')
            : '-',
          note: node.note ?? '',
        };
      })
      .filter((order): order is Order => order !== null);
  }, [data]);

  const debouncedSearch = useCallback(
    debounce((_value: string) => {
      // This is where you would typically set a state that triggers the filtering
      // For this implementation, we'll filter directly in useMemo based on searchTerm
    }, 300),
    [],
  );

  const filteredOrders = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Reset time to start of day

    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay()); // Sunday as start of week
    startOfWeek.setHours(0, 0, 0, 0);

    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    startOfMonth.setHours(0, 0, 0, 0);

    return orders.filter((order: Order) => {
      const searchTermLower = searchTerm.toLowerCase();
      const matchesSearchTerm
        = order.orderNumber.toLowerCase().includes(searchTermLower)
          || order.customerName.toLowerCase().includes(searchTermLower)
          || order.customerPhone.toLowerCase().includes(searchTermLower)
          || order.customerEmail.toLowerCase().includes(searchTermLower)
          || order.product.toLowerCase().includes(searchTermLower);

      const matchesStatus
        = statusFilter === 'Tất cả trạng thái' || order.status === statusFilter;

      const matchesPaymentStatus
        = paymentStatusFilter === 'Tình trạng thanh toán'
          || order.paymentStatus === paymentStatusFilter;

      const orderDueDate = new Date(
        order.dueDate.split('/').reverse().join('-'),
      ); // Convert DD/MM/YYYY to YYYY-MM-DD for Date object
      orderDueDate.setHours(0, 0, 0, 0);

      let matchesTime = true;
      if (timeFilter === 'Hôm nay') {
        matchesTime = orderDueDate.getTime() === today.getTime();
      } else if (timeFilter === 'Tuần này') {
        matchesTime = orderDueDate >= startOfWeek && orderDueDate <= today;
      } else if (timeFilter === 'Tháng này') {
        matchesTime = orderDueDate >= startOfMonth && orderDueDate <= today;
      }

      return (
        matchesSearchTerm
        && matchesStatus
        && matchesPaymentStatus
        && matchesTime
      );
    });
  }, [orders, searchTerm, statusFilter, paymentStatusFilter, timeFilter]);

  const refetchOrders = React.useCallback(() => refetch(), [refetch]);

  const handleViewOrderDetail = useCallback((order: Order) => {
    setSelectedOrder(order);
    setIsDetailDialogOpen(true);
  }, []);

  // Helper functions to get display labels
  const getStatusDisplayLabel = useCallback((status: string) => {
    if (status === 'Tất cả trạng thái') {
      return status;
    }
    return ORDER_STATE_LABELS[status as OrderState] || status;
  }, []);

  const getPaymentStatusDisplayLabel = useCallback((paymentStatus: string) => {
    if (paymentStatus === 'Tình trạng thanh toán') {
      return paymentStatus;
    }
    return (
      PAYMENT_METHOD_LABELS[paymentStatus as PaymentMethod] || paymentStatus
    );
  }, []);

  // Helper function to get orders to export
  const getOrdersToExport = (): Order[] => {
    if (selectedRows.size === 0) {
      // No selection - export all filtered orders
      return filteredOrders;
    } else {
      // Export only selected orders
      return filteredOrders.filter(order => selectedRows.has(order.id));
    }
  };

  // Export to Excel function
  const handleExportExcel = () => {
    const ordersToExport = getOrdersToExport();

    if (ordersToExport.length === 0) {
      toast.warning('⚠️ Không có đơn hàng để xuất', {
        description: 'Vui lòng kiểm tra lại danh sách đơn hàng',
        duration: 3000,
      });
      return;
    }

    try {
      const columns: ExcelColumn[] = [
        { key: 'orderNumber', label: 'SỐ ĐƠN HÀNG' },
        { key: 'customerName', label: 'KHÁCH HÀNG' },
        { key: 'customerPhone', label: 'SĐT' },
        { key: 'customerEmail', label: 'EMAIL' },
        { key: 'product', label: 'SẢN PHẨM' },
        { key: 'totalAmount', label: 'TỔNG TIỀN' },
        { key: 'status', label: 'TRẠNG THÁI ĐƠN HÀNG' },
        { key: 'paymentStatus', label: 'PHƯƠNG THỨC THANH TOÁN' },
        { key: 'orderDate', label: 'NGÀY ĐẶT HÀNG' },
        { key: 'dueDate', label: 'NGÀY ĐẾN HẠN' },
        { key: 'note', label: 'GHI CHÚ' },
      ];

      exportToExcel(ordersToExport, columns, 'orders.xlsx');

      const selectionText
        = selectedRows.size === 0
          ? 'tất cả đơn hàng'
          : `${selectedRows.size} đơn hàng đã chọn`;

      toast.success(`📊 Đã xuất ${ordersToExport.length} đơn hàng`, {
        description: `Xuất ${selectionText} thành file Excel thành công`,
        duration: 3000,
      });
    } catch (error) {
      console.error('Error exporting to Excel:', error);
      toast.error('❌ Lỗi xuất file Excel', {
        description: 'Không thể xuất dữ liệu. Vui lòng thử lại sau.',
        duration: 4000,
      });
    }
  };

  // Export to CSV function
  const handleExportCSV = () => {
    const ordersToExport = getOrdersToExport();

    if (ordersToExport.length === 0) {
      toast.warning('⚠️ Không có đơn hàng để xuất', {
        description: 'Vui lòng kiểm tra lại danh sách đơn hàng',
        duration: 3000,
      });
      return;
    }

    try {
      const headers = [
        'SỐ ĐƠN HÀNG',
        'KHÁCH HÀNG',
        'SĐT',
        'EMAIL',
        'SẢN PHẨM',
        'TỔNG TIỀN',
        'TRẠNG THÁI ĐƠN HÀNG',
        'PHƯƠNG THỨC THANH TOÁN',
        'NGÀY ĐẶT HÀNG',
        'NGÀY ĐẾN HẠN',
        'GHI CHÚ',
      ];

      const worksheetData = [
        headers,
        ...ordersToExport.map(order => [
          order.orderNumber,
          order.customerName,
          order.customerPhone,
          order.customerEmail,
          order.product,
          order.totalAmount,
          order.status,
          order.paymentStatus,
          order.orderDate,
          order.dueDate,
          order.note,
        ]),
      ];

      const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);

      // Set column widths for better CSV formatting (moderate sizes)
      const columnWidths = [
        { wch: 18 }, // SỐ ĐƠN HÀNG - giảm từ 20 xuống 18
        { wch: 30 }, // KHÁCH HÀNG - giảm từ 35 xuống 30
        { wch: 16 }, // SĐT - giảm từ 18 xuống 16
        { wch: 35 }, // EMAIL - giảm từ 40 xuống 35
        { wch: 38 }, // SẢN PHẨM - giảm từ 45 xuống 38
        { wch: 18 }, // TỔNG TIỀN - giảm từ 20 xuống 18
        { wch: 22 }, // TRẠNG THÁI ĐƠN HÀNG - giảm từ 25 xuống 22
        { wch: 22 }, // PHƯƠNG THỨC THANH TOÁN - giảm từ 25 xuống 22
        { wch: 16 }, // NGÀY ĐẶT HÀNG - giảm từ 18 xuống 16
        { wch: 16 }, // NGÀY ĐẾN HẠN - giảm từ 18 xuống 16
        { wch: 35 }, // GHI CHÚ - giảm từ 40 xuống 35
      ];
      worksheet['!cols'] = columnWidths;

      const csv = XLSX.utils.sheet_to_csv(worksheet, { FS: ',', RS: '\r\n' });
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'orders.csv');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      const selectionText
        = selectedRows.size === 0
          ? 'tất cả đơn hàng'
          : `${selectedRows.size} đơn hàng đã chọn`;

      toast.success(`📄 Đã xuất ${ordersToExport.length} đơn hàng`, {
        description: `Xuất ${selectionText} thành file CSV thành công`,
        duration: 3000,
      });
    } catch (error) {
      console.error('CSV export error:', error);
      toast.error('❌ Lỗi xuất file CSV', {
        description: 'Không thể xuất dữ liệu. Vui lòng thử lại.',
        duration: 4000,
      });
    }
  };

  const columns = useMemo(
    (): Column<Order>[] => [
      {
        key: 'orderNumber',
        name: 'SỐ ĐƠN HÀNG',
        width: 180,
        minWidth: 180,
        maxWidth: 250,
        renderCell: ({ row }) => {
          const orderRow = row as Order;
          return (
            <div>
              <p className="font-semibold">{orderRow.orderNumber}</p>
              <p className="text-xs text-gray-500">{orderRow.orderDate}</p>
            </div>
          );
        },
      },
      {
        key: 'customerName',
        name: 'KHÁCH HÀNG',
        width: 220,
        minWidth: 220,
        maxWidth: 300,
        renderCell: ({ row }) => {
          const orderRow = row as Order;
          return (
            <div>
              <p className="font-semibold">{orderRow.customerName}</p>
              <p className="text-xs text-gray-500">{orderRow.customerPhone}</p>
            </div>
          );
        },
      },
      {
        key: 'customerEmail',
        name: 'EMAIL',
        width: 200,
        minWidth: 200,
        maxWidth: 280,
        renderCell: ({ row }) => {
          const orderRow = row as Order;
          return (
            <div>
              <p className="text-xs text-gray-500">{orderRow.customerEmail}</p>
            </div>
          );
        },
      },
      {
        key: 'product',
        name: 'SẢN PHẨM',
        width: 250,
        minWidth: 250,
        maxWidth: 350,
        renderCell: ({ row }) => {
          const orderRow = row as Order;
          return (
            <div>
              <p className="font-medium">{orderRow.product}</p>
              {orderRow.note && (
                <p className="text-xs text-gray-500 mt-1">{orderRow.note}</p>
              )}
            </div>
          );
        },
      },
      {
        key: 'totalAmount',
        name: 'TỔNG TIỀN',
        width: 150,
        minWidth: 150,
        maxWidth: 200,
        renderCell: ({ row }) => {
          const orderRow = row as Order;
          return (
            <div className="text-right">
              <p className="font-semibold text-blue-600">
                {orderRow.totalAmount}
              </p>
            </div>
          );
        },
      },
      {
        key: 'status',
        name: 'TRẠNG THÁI ĐƠN HÀNG',
        width: 180,
        minWidth: 180,
        maxWidth: 220,
        renderCell: ({ row }) => {
          const orderRow = row as Order;
          return (
            <span
              className={`px-2 py-1 text-xs rounded-full ${statusColorMap[orderRow.status]}`}
            >
              {ORDER_STATE_LABELS[orderRow.status]}
            </span>
          );
        },
      },
      {
        key: 'paymentStatus',
        name: 'PHƯƠNG THỨC THANH TOÁN',
        width: 200,
        minWidth: 200,
        maxWidth: 250,
        renderCell: ({ row }) => {
          const orderRow = row as Order;
          return (
            <span
              className={`px-2 py-1 text-xs rounded-full ${statusColorMap[orderRow.paymentStatus]}`}
            >
              {PAYMENT_METHOD_LABELS[orderRow.paymentStatus]}
            </span>
          );
        },
      },
      {
        key: 'dueDate',
        name: 'NGÀY ĐẾN HẠN',
        width: 160,
        minWidth: 160,
        maxWidth: 200,
        renderCell: ({ row }) => {
          const orderRow = row as Order;
          const today = new Date();
          const dueDate = new Date(
            orderRow.dueDate.split('/').reverse().join('-'),
          );
          const isOverdue = dueDate < today;

          return (
            <div className="text-center flex items-center gap-2 justify-center">
              {isOverdue && (
                <span className="px-2 py-1 text-xs rounded-full bg-red-100 text-red-600">
                  Quá hạn
                </span>
              )}
            </div>
          );
        },
      },
      {
        key: 'actions',
        name: 'THAO TÁC',
        width: 120,
        minWidth: 120,
        maxWidth: 150,
        renderCell: ({ row }) => {
          const orderRow = row as Order;
          return (
            <div className="flex items-center justify-center gap-2">
              <Eye
                size={18}
                className="text-gray-500 cursor-pointer hover:text-blue-500"
                onClick={() => handleViewOrderDetail(orderRow)}
              />
            </div>
          );
        },
      },
    ],
    [refetchOrders, handleViewOrderDetail],
  );

  return (
    <div className="p-6 bg-white rounded-lg shadow-sm">
      {/* Custom CSS for column widths */}
      <style jsx>
        {`
          :global(.order-list-table table) {
            table-layout: fixed !important;
            width: 100% !important;
          }
          :global(.order-list-table th:nth-child(2)) {
            width: 180px !important;
            min-width: 180px !important;
            max-width: 180px !important;
          } /* SỐ ĐƠN HÀNG */
          :global(.order-list-table th:nth-child(3)) {
            width: 220px !important;
            min-width: 220px !important;
            max-width: 220px !important;
          } /* KHÁCH HÀNG */
          :global(.order-list-table th:nth-child(4)) {
            width: 200px !important;
            min-width: 200px !important;
            max-width: 200px !important;
          } /* EMAIL */
          :global(.order-list-table th:nth-child(5)) {
            width: 250px !important;
            min-width: 250px !important;
            max-width: 250px !important;
          } /* SẢN PHẨM */
          :global(.order-list-table th:nth-child(6)) {
            width: 150px !important;
            min-width: 150px !important;
            max-width: 150px !important;
          } /* TỔNG TIỀN */
          :global(.order-list-table th:nth-child(7)) {
            width: 180px !important;
            min-width: 180px !important;
            max-width: 180px !important;
          } /* TRẠNG THÁI ĐƠN HÀNG */
          :global(.order-list-table th:nth-child(8)) {
            width: 200px !important;
            min-width: 200px !important;
            max-width: 200px !important;
          } /* PHƯƠNG THỨC THANH TOÁN */
          :global(.order-list-table th:nth-child(9)) {
            width: 160px !important;
            min-width: 160px !important;
            max-width: 160px !important;
          } /* NGÀY ĐẾN HẠN */
          :global(.order-list-table th:nth-child(10)) {
            width: 120px !important;
            min-width: 120px !important;
            max-width: 120px !important;
          } /* THAO TÁC */

          :global(.order-list-table td:nth-child(2)) {
            width: 180px !important;
            min-width: 180px !important;
            max-width: 180px !important;
          }
          :global(.order-list-table td:nth-child(3)) {
            width: 220px !important;
            min-width: 220px !important;
            max-width: 220px !important;
          }
          :global(.order-list-table td:nth-child(4)) {
            width: 200px !important;
            min-width: 200px !important;
            max-width: 200px !important;
          }
          :global(.order-list-table td:nth-child(5)) {
            width: 250px !important;
            min-width: 250px !important;
            max-width: 250px !important;
          }
          :global(.order-list-table td:nth-child(6)) {
            width: 150px !important;
            min-width: 150px !important;
            max-width: 150px !important;
          }
          :global(.order-list-table td:nth-child(7)) {
            width: 180px !important;
            min-width: 180px !important;
            max-width: 180px !important;
          }
          :global(.order-list-table td:nth-child(8)) {
            width: 200px !important;
            min-width: 200px !important;
            max-width: 200px !important;
          }
          :global(.order-list-table td:nth-child(9)) {
            width: 160px !important;
            min-width: 160px !important;
            max-width: 160px !important;
          }
          :global(.order-list-table td:nth-child(10)) {
            width: 120px !important;
            min-width: 120px !important;
            max-width: 120px !important;
          }

          /* Force text wrapping and overflow handling */
          :global(.order-list-table td) {
            word-wrap: break-word !important;
            overflow-wrap: break-word !important;
            white-space: normal !important;
          }
        `}
      </style>

      <div className="flex justify-between items-center mb-4 gap-4">
        <h2 className="text-xl font-bold whitespace-nowrap">
          Quản lý Đơn hàng
        </h2>

        <div className="flex items-center gap-4 mb-4 flex-wrap flex-1 justify-end">
          <Input
            placeholder="Tìm kiếm theo số đơn hàng, tên khách hàng, SĐT, email, sản phẩm"
            className="max-w-xs"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              debouncedSearch(e.target.value);
            }}
          />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                {getStatusDisplayLabel(statusFilter)}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem
                onSelect={() => setStatusFilter('Tất cả trạng thái')}
              >
                Tất cả trạng thái
              </DropdownMenuItem>
              {Object.values(OrderState).map(status => (
                <DropdownMenuItem
                  key={status}
                  onSelect={() => setStatusFilter(status)}
                >
                  {ORDER_STATE_LABELS[status]}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                {getPaymentStatusDisplayLabel(paymentStatusFilter)}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem
                onSelect={() => setPaymentStatusFilter('Tình trạng thanh toán')}
              >
                Tình trạng thanh toán
              </DropdownMenuItem>
              {Object.values(PaymentMethod).map(method => (
                <DropdownMenuItem
                  key={method}
                  onSelect={() => setPaymentStatusFilter(method)}
                >
                  {PAYMENT_METHOD_LABELS[method]}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">{timeFilter}</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onSelect={() => setTimeFilter('Thời gian')}>
                Thời gian
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => setTimeFilter('Hôm nay')}>
                Hôm nay
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => setTimeFilter('Tuần này')}>
                Tuần này
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => setTimeFilter('Tháng này')}>
                Tháng này
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button
            className="button-blue"
            onClick={() => setIsModalAddOpen(true)}
          >
            <Plus size={18} />
            Tạo đơn hàng
          </Button>
        </div>
      </div>
      <OrderCreationModal
        open={isModalAddOpen}
        onOpenChange={setIsModalAddOpen}
      />

      {selectedRows.size > 0 && (
        <div className="bg-blue-50 p-3 rounded-lg flex justify-between items-center mb-4">
          <div className="flex items-center gap-2 text-blue-800">
            <span>
              Đã chọn
              {selectedRows.size}
              {' '}
              đơn hàng
            </span>
            <Button variant="link" onClick={() => setSelectedRows(new Set())}>
              Bỏ chọn tất cả
            </Button>
          </div>
          <div className="flex gap-2 flex-wrap">
            <Button className="bg-green-500 hover:bg-green-600 text-white flex items-center gap-2">
              <Check size={18} />
              Đánh dấu đã thanh toán
            </Button>
            <Button className="bg-blue-500 hover:bg-blue-600 text-white flex items-center gap-2">
              <Clock size={18} />
              Hoàn thành
            </Button>
            <Button className="bg-orange-500 hover:bg-orange-600 text-white flex items-center gap-2">
              <Send size={18} />
              Gửi nhắc nhở
            </Button>
            <Button
              className="bg-gray-500 hover:bg-gray-600 text-white flex items-center gap-2"
              onClick={handleExportCSV}
              title={
                selectedRows.size === 0
                  ? 'Xuất tất cả đơn hàng'
                  : `Xuất ${selectedRows.size} đơn hàng đã chọn`
              }
            >
              <Download size={18} />
              {selectedRows.size === 0
                ? 'Xuất CSV (Tất cả)'
                : `Xuất CSV (${selectedRows.size})`}
            </Button>
            <Button
              className="bg-green-600 hover:bg-green-700 text-white flex items-center gap-2"
              onClick={handleExportExcel}
              title={
                selectedRows.size === 0
                  ? 'Xuất tất cả đơn hàng'
                  : `Xuất ${selectedRows.size} đơn hàng đã chọn`
              }
            >
              <Download size={18} />
              {selectedRows.size === 0
                ? 'Xuất Excel (Tất cả)'
                : `Xuất Excel (${selectedRows.size})`}
            </Button>
          </div>
        </div>
      )}

      {error && (
        <p>
          Lỗi khi tải đơn hàng:
          {error.message}
        </p>
      )}
      {!loading && !error && (
        <div
          style={
            {
              '--col-orderNumber-width': '180px',
              '--col-customerName-width': '220px',
              '--col-customerEmail-width': '200px',
              '--col-product-width': '250px',
              '--col-totalAmount-width': '150px',
              '--col-status-width': '180px',
              '--col-paymentStatus-width': '200px',
              '--col-dueDate-width': '160px',
              '--col-actions-width': '120px',
            } as React.CSSProperties
          }
        >
          <ReactTableGridCustom
            className="order-list-table"
            columns={columns}
            data={filteredOrders}
            rowKeyGetter={(row: Order) => row.id}
            selectedRows={selectedRows}
            onSelectedRowsChange={setSelectedRows}
            // Override default column options to respect our custom widths
            defaultColumnOptions={{
              minWidth: 120, // Lower default minWidth
              renderCell: ({ column, row }) => {
                const value = get(row, column.key);
                return [null, undefined, ''].includes(value as any)
                  ? '-'
                  : value;
              },
            }}
            // hiddenSTT={true} // Hide default STT column if SelectColumn is used
          />
        </div>
      )}

      {/* Order Detail Dialog */}
      <OrderDetailDialog
        open={isDetailDialogOpen}
        onOpenChange={setIsDetailDialogOpen}
        order={selectedOrder}
        refetchOrders={refetchOrders}
      />
    </div>
  );
};

export default OrderListTab;
