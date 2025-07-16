/* eslint-disable react/no-array-index-key */
'use client';
import type { FC } from 'react';
import type { Column } from 'react-data-grid';
import OrderCreationModal from '@/components/order-management/order-creation-modal';
import ReactTableGridCustom from '@/components/react-table-grid-custom';
import { Button } from '@/components/shadcn-ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/shadcn-ui/dropdown-menu';
import { Input } from '@/components/shadcn-ui/input';
import { debounce, get } from 'lodash-es';
import React, { useCallback, useMemo, useState } from 'react';
import { FiMoreVertical } from 'react-icons/fi'; // Using FiMoreVertical as an alternative
import { LuCheck, LuClock, LuDownload, LuEye, LuMessageSquare, LuPlus, LuSend } from 'react-icons/lu';

// Define types for Order data
type Order = {
  id: string;
  customerName: string;
  customerPhone: string;
  product: string;
  totalAmount: string;
  status: 'Confirmed' | 'Processing' | 'Cancelled';
  paymentStatus: 'Paid' | 'Unpaid';
  dueDate: string;
  tags: ('VIP' | 'Urgent')[];
};

// Color map for status tags
const statusColorMap = {
  Confirmed: 'bg-blue-100 text-blue-600',
  Processing: 'bg-yellow-100 text-yellow-600',
  Cancelled: 'bg-gray-100 text-gray-600',
  Paid: 'bg-green-100 text-green-600',
  Unpaid: 'bg-orange-100 text-orange-600',
  Overdue: 'bg-red-100 text-red-600',
  VIP: 'bg-purple-100 text-purple-600',
  Urgent: 'bg-red-100 text-red-600',
};

const OrderListTab: FC = () => {
  const [selectedRows, setSelectedRows] = useState(() => new Set<string>());
  const [isModalAddOpen, setIsModalAddOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All Status');
  const [paymentStatusFilter, setPaymentStatusFilter] = useState<string>('Payment Status');
  const [timeFilter, setTimeFilter] = useState<string>('Time');
  const [tagFilter, setTagFilter] = useState<string>('Tags');

  const [orders] = useState<Order[]>([
    {
      id: 'DH20250611001',
      customerName: 'Nguyen Van A',
      customerPhone: '0901234567',
      product: 'CRM Consulting Package',
      totalAmount: '7.920.000 đ',
      status: 'Confirmed',
      paymentStatus: 'Paid',
      dueDate: '11/6/2025',
      tags: ['VIP', 'Urgent'],
    },
    // Add more sample data for testing filter
    {
      id: 'DH20250611002',
      customerName: 'Tran Thi B',
      customerPhone: '0987654321',
      product: 'Warehouse Management Software',
      totalAmount: '15.000.000 đ',
      status: 'Processing',
      paymentStatus: 'Unpaid',
      dueDate: '20/6/2025',
      tags: [],
    },
    {
      id: 'DH20250611003',
      customerName: 'Le Van C',
      customerPhone: '0912345678',
      product: 'Technical Support Service',
      totalAmount: '2.500.000 đ',
      status: 'Cancelled',
      paymentStatus: 'Unpaid',
      dueDate: '15/6/2025',
      tags: ['Urgent'],
    },
    {
      id: 'DH20250611004',
      customerName: 'Pham Thi D',
      customerPhone: '0923456789',
      product: 'CRM Consulting Package',
      totalAmount: '7.920.000 đ',
      status: 'Confirmed',
      paymentStatus: 'Unpaid',
      dueDate: '18/6/2025',
      tags: ['VIP'],
    },
    {
      id: 'DH20250611005',
      customerName: 'Hoang Van E',
      customerPhone: '0934567890',
      product: 'Warehouse Management Software',
      totalAmount: '15.000.000 đ',
      status: 'Processing',
      paymentStatus: 'Paid',
      dueDate: '25/6/2025',
      tags: [],
    },
    {
      id: 'DH20250611006',
      customerName: 'Nguyen Thi F',
      customerPhone: '0945678901',
      product: 'Technical Support Service',
      totalAmount: '2.500.000 đ',
      status: 'Confirmed',
      paymentStatus: 'Paid',
      dueDate: '22/6/2025',
      tags: [],
    },
  ]);

  // eslint-disable-next-line react-hooks/exhaustive-deps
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

    return orders.filter((order) => {
      const searchTermLower = searchTerm.toLowerCase();
      const matchesSearchTerm
        = order.id.toLowerCase().includes(searchTermLower)
          || order.customerName.toLowerCase().includes(searchTermLower);

      const matchesStatus
        = statusFilter === 'All Status' || order.status === statusFilter;

      const matchesPaymentStatus
        = paymentStatusFilter === 'Payment Status' || order.paymentStatus === paymentStatusFilter;

      const matchesTag
        = tagFilter === 'Tags' || order.tags.includes(tagFilter as 'VIP' | 'Urgent');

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

      return matchesSearchTerm && matchesStatus && matchesPaymentStatus && matchesTag && matchesTime;
    });
  }, [orders, searchTerm, statusFilter, paymentStatusFilter, timeFilter, tagFilter]);

  const columns = useMemo((): Column<Order, unknown>[] => [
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
      key: 'customer',
      name: 'CUSTOMER',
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
    { key: 'product', name: 'PRODUCT' },
    { key: 'totalAmount', name: 'TOTAL AMOUNT' },
    {
      key: 'status',
      name: 'STATUS',
      renderCell: ({ row }) => {
        const orderRow = row as Order;
        return (
          <span className={`px-2 py-1 text-xs rounded-full ${statusColorMap[orderRow.status]}`}>
            {orderRow.status}
          </span>
        );
      },
    },
    {
      key: 'paymentStatus',
      name: 'PAYMENT STATUS',
      renderCell: ({ row }) => {
        const orderRow = row as Order;
        return (
          <span className={`px-2 py-1 text-xs rounded-full ${statusColorMap[orderRow.paymentStatus]}`}>
            {orderRow.paymentStatus}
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
      key: 'tags',
      name: 'TAGS',
      renderCell: ({ row }) => {
        const orderRow = row as Order;
        return (
          <div className="flex gap-1">
            {orderRow.tags.map((tag, idx) => (
              <span key={idx} className={`px-2 py-1 text-xs rounded-full ${statusColorMap[tag]}`}>
                {tag}
              </span>
            ))}
          </div>
        );
      },
    },
    {
      key: 'actions',
      name: 'ACTIONS',
      renderCell: () => (
        <div className="flex items-center gap-2">
          <LuEye size={18} className="text-gray-500 cursor-pointer" />
          <LuMessageSquare size={18} className="text-gray-500 cursor-pointer" />
          <FiMoreVertical size={18} className="text-gray-500 cursor-pointer" />
        </div>
      ),
    },
  ], []);

  return (
    <div className="p-6 bg-white rounded-lg shadow-sm">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Order Management</h2>
        <Button className="flex items-center gap-2" onClick={() => setIsModalAddOpen(true)}>
          <LuPlus size={18} />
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
            <DropdownMenuItem onSelect={() => setStatusFilter('Confirmed')}>Confirmed</DropdownMenuItem>
            <DropdownMenuItem onSelect={() => setStatusFilter('Processing')}>Processing</DropdownMenuItem>
            <DropdownMenuItem onSelect={() => setStatusFilter('Cancelled')}>Cancelled</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">{paymentStatusFilter}</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem onSelect={() => setPaymentStatusFilter('Payment Status')}>Payment Status</DropdownMenuItem>
            <DropdownMenuItem onSelect={() => setPaymentStatusFilter('Paid')}>Paid</DropdownMenuItem>
            <DropdownMenuItem onSelect={() => setPaymentStatusFilter('Unpaid')}>Unpaid</DropdownMenuItem>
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
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">{tagFilter}</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem onSelect={() => setTagFilter('Tags')}>Tags</DropdownMenuItem>
            <DropdownMenuItem onSelect={() => setTagFilter('VIP')}>VIP</DropdownMenuItem>
            <DropdownMenuItem onSelect={() => setTagFilter('Urgent')}>Urgent</DropdownMenuItem>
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
              <LuCheck size={18} />
              Mark as Paid
            </Button>
            <Button className="bg-blue-500 hover:bg-blue-600 text-white flex items-center gap-2">
              <LuClock size={18} />
              Complete
            </Button>
            <Button className="bg-orange-500 hover:bg-orange-600 text-white flex items-center gap-2">
              <LuSend size={18} />
              Send Reminder
            </Button>
            <Button className="bg-gray-500 hover:bg-gray-600 text-white flex items-center gap-2">
              <LuDownload size={18} />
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

      <ReactTableGridCustom
        columns={columns}
        data={filteredOrders}
        rowKeyGetter={row => row.id}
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
    </div>
  );
};

export default OrderListTab;
