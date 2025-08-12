/* eslint-disable react-hooks/exhaustive-deps */
'use client';
import type { FC } from 'react';
import type { Column } from 'react-data-grid';
import OrderCreationModal from '@/components/order-management/order-creation-modal';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Button } from '@/components/shadcn-ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/shadcn-ui/dropdown-menu';
import { Input } from '@/components/shadcn-ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/shadcn-ui/select';
import { useFindManyOrderQuery, useUpdateOrderMutation } from '@/generated/graphql';
import { ORDER_STATE_LABELS, OrderState, PAYMENT_METHOD_LABELS, PaymentMethod } from '@/types/order';
import { debounce, get } from 'lodash-es';
import { Check, Clock, Download, Eye, MessageSquare, Plus, Send } from 'lucide-react';
import React, { useCallback, useMemo, useState } from 'react';
import { FiMoreVertical } from 'react-icons/fi';

type Order = {
  id: string;
  customerName: string;
  customerPhone: string;
  product: string;
  totalAmount: string;
  status: OrderState;
  paymentStatus: PaymentMethod;
  dueDate: string;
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

type OrderStatusDropdownProps = {
  orderRow: Order;
  refetchOrders: () => void;
};

const OrderStatusDropdown: React.FC<OrderStatusDropdownProps> = ({ orderRow, refetchOrders }) => {
  const [updateOrder, { loading }] = useUpdateOrderMutation();

  const handleChange = async (newState: OrderState) => {
    await updateOrder({
      variables: {
        updateOrderId: orderRow.id,
        data: { state: newState as any }, // Fix type error, cast to any or OrderStateEnum if available
      },
    });
    refetchOrders();
  };

  return (
    <div className="min-w-[120px]">
      <Select value={orderRow.status} onValueChange={handleChange} disabled={loading}>
        <SelectTrigger className={`px-2 py-1 text-xs rounded-full w-full ${statusColorMap[orderRow.status]}`}>
          <SelectValue placeholder="Chọn trạng thái" />
        </SelectTrigger>
        <SelectContent>
          {Object.values(OrderState).map(state => (
            <SelectItem key={state} value={state}>
              {ORDER_STATE_LABELS[state]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};

const OrderListTab: FC = () => {
  const [selectedRows, setSelectedRows] = useState<Set<string>>(() => new Set());
  const [isModalAddOpen, setIsModalAddOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All Status');
  const [paymentStatusFilter, setPaymentStatusFilter] = useState<string>('Payment Status');
  const [timeFilter, setTimeFilter] = useState<string>('Time');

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
        customerName: `${node.person?.name?.firstName ?? ''} ${node.person?.name?.lastName ?? ''}`.trim(),
        customerPhone: node.person?.phones?.primaryPhoneNumber ?? '-',
        product: productItems,
        totalAmount: new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(node.totalAmount ?? 0),
        status: node.state ?? OrderState.DRAFT,
        paymentStatus: node.paymentMethod ?? PaymentMethod.CUSTOM,
        dueDate: node.dueDate ? new Date(node.dueDate).toLocaleDateString('vi-VN') : '-',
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
        = order.id.toLowerCase().includes(searchTermLower)
          || order.customerName.toLowerCase().includes(searchTermLower);

      const matchesStatus
        = statusFilter === 'All Status' || order.status === statusFilter;

      const matchesPaymentStatus
        = paymentStatusFilter === 'Payment Status' || order.paymentStatus === paymentStatusFilter;

      const orderDueDate = new Date(order.dueDate.split('/').reverse().join('-')); // Convert DD/MM/YYYY to YYYY-MM-DD for Date object
      orderDueDate.setHours(0, 0, 0, 0);

      let matchesTime = true;
      if (timeFilter === 'Today') {
        matchesTime = orderDueDate.getTime() === today.getTime();
      } else if (timeFilter === 'This Week') {
        matchesTime = orderDueDate >= startOfWeek && orderDueDate <= today;
      } else if (timeFilter === 'This Month') {
        matchesTime = orderDueDate >= startOfMonth && orderDueDate <= today;
      }

      return matchesSearchTerm && matchesStatus && matchesPaymentStatus && matchesTime;
    });
  }, [orders, searchTerm, statusFilter, paymentStatusFilter, timeFilter]);

  const refetchOrders = React.useCallback(() => refetch(), [refetch]);
  const columns = useMemo((): Column<Order>[] => [
    {
      key: 'id',
      name: 'ORDER ID',
      renderCell: ({ row }) => {
        const orderRow = row as Order;
        return (
          <div>
            <p className="font-semibold">{orderRow.id}</p>
            <p className="text-xs text-gray-500">{orderRow.dueDate}</p>
          </div>
        );
      },
    },
    {
      key: 'status',
      name: 'STATUS',
      renderCell: ({ row }) => <OrderStatusDropdown orderRow={row as Order} refetchOrders={refetchOrders} />,
    },
    {
      key: 'paymentStatus',
      name: 'PAYMENT STATUS',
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
      name: 'DUE DATE',
      renderCell: ({ row }) => {
        const orderRow = row as Order;
        const isOverdue = orderRow.dueDate === 'Quá hạn'; // Placeholder logic
        return (
          <span className={`px-2 py-1 text-xs rounded-full ${isOverdue ? statusColorMap.Overdue : 'bg-gray-100 text-gray-600'}`}>
            {orderRow.dueDate}
          </span>
        );
      },
    },
    {
      key: 'actions',
      name: 'ACTIONS',
      renderCell: () => (
        <div className="flex items-center gap-2">
          <Eye size={18} className="text-gray-500 cursor-pointer" />
          <MessageSquare size={18} className="text-gray-500 cursor-pointer" />
          <FiMoreVertical size={18} className="text-gray-500 cursor-pointer" />
        </div>
      ),
    },
  ], [refetchOrders]);

  return (
    <div className="p-6 bg-white rounded-lg shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Order Management</h2>
        <Button className="flex items-center gap-2" onClick={() => setIsModalAddOpen(true)}>
          <Plus size={18} />
          Create Order
        </Button>
      </div>
      <OrderCreationModal open={isModalAddOpen} onOpenChange={setIsModalAddOpen} />
      <div className="flex items-center gap-4 mb-4">
        <Input
          placeholder="Search orders by ID, customer name"
          className="max-w-xs"
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            debouncedSearch(e.target.value);
          }}
        />
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">{statusFilter}</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem onSelect={() => setStatusFilter('All Status')}>All Status</DropdownMenuItem>
            {Object.values(OrderState).map(status => (
              <DropdownMenuItem key={status} onSelect={() => setStatusFilter(status)}>{ORDER_STATE_LABELS[status]}</DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">{paymentStatusFilter}</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem onSelect={() => setPaymentStatusFilter('Payment Status')}>Payment Status</DropdownMenuItem>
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
            <DropdownMenuItem onSelect={() => setTimeFilter('Time')}>Time</DropdownMenuItem>
            <DropdownMenuItem onSelect={() => setTimeFilter('Today')}>Today</DropdownMenuItem>
            <DropdownMenuItem onSelect={() => setTimeFilter('This Week')}>This Week</DropdownMenuItem>
            <DropdownMenuItem onSelect={() => setTimeFilter('This Month')}>This Month</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {selectedRows.size > 0 && (
        <div className="bg-blue-50 p-3 rounded-lg flex justify-between items-center mb-4">
          <div className="flex items-center gap-2 text-blue-800">
            <span>
              Selected
              {' '}
              {selectedRows.size}
              {' '}
              orders
            </span>
            <Button variant="link" onClick={() => setSelectedRows(new Set())}>Clear Selection</Button>
          </div>
          <div className="flex gap-2">
            <Button className="bg-green-500 hover:bg-green-600 text-white flex items-center gap-2">
              <Check size={18} />
              Mark as Paid
            </Button>
            <Button className="bg-blue-500 hover:bg-blue-600 text-white flex items-center gap-2">
              <Clock size={18} />
              Complete
            </Button>
            <Button className="bg-orange-500 hover:bg-orange-600 text-white flex items-center gap-2">
              <Send size={18} />
              Send Reminder
            </Button>
            <Button className="bg-gray-500 hover:bg-gray-600 text-white flex items-center gap-2">
              <Download size={18} />
              Export CSV
            </Button>
          </div>
        </div>
      )}

      <div className="text-sm text-gray-600 mb-4">
        Showing
        {' '}
        {filteredOrders.length}
        {' '}
        of
        {' '}
        {orders.length}
        {' '}
        orders
      </div>

      {loading && <p>Loading...</p>}
      {error && (
        <p>
          Error loading orders:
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
    </div>
  );
};

export default OrderListTab;
