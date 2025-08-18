/* eslint-disable style/indent-binary-ops */
/* eslint-disable react-hooks/exhaustive-deps */
'use client';
import type { ExcelColumn } from '@/utils/exportToExcel';
import type { FC } from 'react';
import type { Column } from 'react-data-grid';
import OrderCreationModal from '@/components/order-management/order-creation-modal';
import OrderDetailDialog from '@/components/order-management/order-detail-dialog';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Button } from '@/components/shadcn-ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/shadcn-ui/dropdown-menu';
import { Input } from '@/components/shadcn-ui/input';
import { useFindManyOrderQuery } from '@/generated/graphql';
import { ORDER_STATE_LABELS, OrderState, PAYMENT_METHOD_LABELS, PaymentMethod } from '@/types/order';
import { exportToExcel } from '@/utils/exportToExcel';
import { debounce, get } from 'lodash-es';
import { Check, Clock, Download, Eye, Plus, Send } from 'lucide-react';
import React, { useCallback, useMemo, useState } from 'react';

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
  const [selectedRows, setSelectedRows] = useState<Set<string>>(() => new Set());
  const [isModalAddOpen, setIsModalAddOpen] = useState(false);
  const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('Tất cả trạng thái');
  const [paymentStatusFilter, setPaymentStatusFilter] = useState<string>('Tình trạng thanh toán');
  const [timeFilter, setTimeFilter] = useState<string>('Thời gian');

  const { data, loading, error, refetch } = useFindManyOrderQuery();

  const orders: Order[] = useMemo(() => {
    const orderEdges = data?.orders?.edges;
    if (!orderEdges) {
      return [];
    }

    return orderEdges.map((edge) => {
      if (!edge?.node) {
        return null;
      }
      const { node } = edge;
      const productItems = node.productOrders?.edges?.map(e => e?.node?.product?.name).filter(Boolean).join(', ') || '-';

      return {
        id: node.id,
        orderNumber: node.orderNumber ?? '-',
        customerName: `${node.person?.name?.firstName ?? ''} ${node.person?.name?.lastName ?? ''}`.trim(),
        customerPhone: node.person?.phones?.primaryPhoneNumber ?? '-',
        customerEmail: node.person?.emails?.primaryEmail ?? '-',
        product: productItems,
        totalAmount: new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(node.totalAmount ?? 0),
        status: node.state ?? OrderState.DRAFT,
        paymentStatus: node.paymentMethod ?? PaymentMethod.CUSTOM,
        orderDate: node.orderDate ? new Date(node.orderDate).toLocaleDateString('vi-VN') : '-',
        dueDate: node.dueDate ? new Date(node.dueDate).toLocaleDateString('vi-VN') : '-',
        note: node.note ?? '',
      };
    }).filter((order): order is Order => order !== null);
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
        = paymentStatusFilter === 'Tình trạng thanh toán' || order.paymentStatus === paymentStatusFilter;

      const orderDueDate = new Date(order.dueDate.split('/').reverse().join('-')); // Convert DD/MM/YYYY to YYYY-MM-DD for Date object
      orderDueDate.setHours(0, 0, 0, 0);

      let matchesTime = true;
      if (timeFilter === 'Hôm nay') {
        matchesTime = orderDueDate.getTime() === today.getTime();
      } else if (timeFilter === 'Tuần này') {
        matchesTime = orderDueDate >= startOfWeek && orderDueDate <= today;
      } else if (timeFilter === 'Tháng này') {
        matchesTime = orderDueDate >= startOfMonth && orderDueDate <= today;
      }

      return matchesSearchTerm && matchesStatus && matchesPaymentStatus && matchesTime;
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
    return PAYMENT_METHOD_LABELS[paymentStatus as PaymentMethod] || paymentStatus;
  }, []);
  const columns = useMemo((): Column<Order>[] => [
    {
      key: 'orderNumber',
      name: 'SỐ ĐƠN HÀNG',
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
      renderCell: ({ row }) => {
        const orderRow = row as Order;
        return (
          <div className="text-right">
            <p className="font-semibold text-blue-600">{orderRow.totalAmount}</p>
          </div>
        );
      },
    },
    {
      key: 'status',
      name: 'TRẠNG THÁI ĐƠN HÀNG',
      renderCell: ({ row }) => {
        const orderRow = row as Order;
        return (
          <span className={`px-2 py-1 text-xs rounded-full ${statusColorMap[orderRow.status]}`}>
            {ORDER_STATE_LABELS[orderRow.status]}
          </span>
        );
      },
    },
    {
      key: 'paymentStatus',
      name: 'PHƯƠNG THỨC THANH TOÁN',
      renderCell: ({ row }) => {
        const orderRow = row as Order;
        return (
          <span className={`px-2 py-1 text-xs rounded-full ${statusColorMap[orderRow.paymentStatus]}`}>
            {PAYMENT_METHOD_LABELS[orderRow.paymentStatus]}
          </span>
        );
      },
    },
    {
      key: 'dueDate',
      name: 'NGÀY ĐẾN HẠN',
      renderCell: ({ row }) => {
        const orderRow = row as Order;
        const today = new Date();
        const dueDate = new Date(orderRow.dueDate.split('/').reverse().join('-'));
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
  ], [refetchOrders, handleViewOrderDetail]);

  return (
    <div className="p-6 bg-white rounded-lg shadow-sm">
      <div className="flex justify-between items-center mb-4 gap-4">
        <h2 className="text-xl font-bold whitespace-nowrap">Quản lý Đơn hàng</h2>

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
              <Button variant="outline">{getStatusDisplayLabel(statusFilter)}</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onSelect={() => setStatusFilter('Tất cả trạng thái')}>Tất cả trạng thái</DropdownMenuItem>
              {Object.values(OrderState).map(status => (
                <DropdownMenuItem key={status} onSelect={() => setStatusFilter(status)}>{ORDER_STATE_LABELS[status]}</DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">{getPaymentStatusDisplayLabel(paymentStatusFilter)}</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onSelect={() => setPaymentStatusFilter('Tình trạng thanh toán')}>Tình trạng thanh toán</DropdownMenuItem>
              {Object.values(PaymentMethod).map(method => (
                <DropdownMenuItem key={method} onSelect={() => setPaymentStatusFilter(method)}>{PAYMENT_METHOD_LABELS[method]}</DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">{timeFilter}</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onSelect={() => setTimeFilter('Thời gian')}>Thời gian</DropdownMenuItem>
              <DropdownMenuItem onSelect={() => setTimeFilter('Hôm nay')}>Hôm nay</DropdownMenuItem>
              <DropdownMenuItem onSelect={() => setTimeFilter('Tuần này')}>Tuần này</DropdownMenuItem>
              <DropdownMenuItem onSelect={() => setTimeFilter('Tháng này')}>Tháng này</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button className="button-blue" onClick={() => setIsModalAddOpen(true)}>
            <Plus size={18} />
            Tạo đơn hàng
          </Button>
        </div>

      </div>
      <OrderCreationModal open={isModalAddOpen} onOpenChange={setIsModalAddOpen} />

      {selectedRows.size > 0 && (
        <div className="bg-blue-50 p-3 rounded-lg flex justify-between items-center mb-4">
          <div className="flex items-center gap-2 text-blue-800">
            <span>
              Đã chọn
              {' '}
              {selectedRows.size}
              {' '}
              đơn hàng
            </span>
            <Button variant="link" onClick={() => setSelectedRows(new Set())}>Bỏ chọn tất cả</Button>
          </div>
          <div className="flex gap-2">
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
            <Button className="bg-gray-500 hover:bg-gray-600 text-white flex items-center gap-2">
              <Download size={18} />
              Xuất CSV
            </Button>
            <Button
              className="bg-green-600 hover:bg-green-700 text-white flex items-center gap-2"
              onClick={() => {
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
                exportToExcel(filteredOrders, columns, 'orders.xlsx');
              }}
            >
              <Download size={18} />
              Xuất Excel
            </Button>
          </div>
        </div>
      )}

      {loading && <p>Đang tải...</p>}
      {error && (
        <p>
          Lỗi khi tải đơn hàng:
          {error.message}
        </p>
      )}
      {!loading && !error && (
        <ReactTableGridCustom
          columns={columns}
          data={filteredOrders}
          rowKeyGetter={(row: Order) => row.id}
          selectedRows={selectedRows}
          onSelectedRowsChange={setSelectedRows}
          // Add custom renderers for checkbox if needed, but SelectColumn handles it
          defaultColumnOptions={{
            renderCell: ({ column, row }) => {
              const value = get(row, column.key);
              return [null, undefined, ''].includes(value as any) ? '-' : value;
            },
          }}
        // hiddenSTT={true} // Hide default STT column if SelectColumn is used
        />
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
