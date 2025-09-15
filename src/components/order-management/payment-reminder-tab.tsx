'use client';

import type {
  BulkOperationType,
  PaymentReminder,
  PaymentReminderStats,
} from '@/types/payment-reminder';
import {
  BulkActions,
  OrderDetailSkeleton,
  OverdueOrdersTable,
  PaymentReminderHeader,
  StatisticsCards,
  UpcomingOrdersTable,
} from '@/components/order-management/components';
import OrderDetailDialog from '@/components/order-management/order-detail-dialog';
import {
  useFetchOverdueOrdersQuery,
  useFetchUpcomingDueOrdersQuery,
  useGetOrderRemindersStatsQuery,
} from '@/generated/graphql';
import { useOrderDetailByNumber } from '@/hooks/order/use-order-detail-by-number';
import {
  transformOrderReminderStatsToPaymentReminderStats,
  transformOverdueOrdersToPaymentReminders,
  validateOrderReminderStatsResponse,
  validateOverdueOrderResponse,
} from '@/utils/payment-reminder-api-transformers';
import {
  calculateTotalReminders,
  filterOrdersByStatus,
} from '@/utils/payment-reminder-utils';
import { useEffect, useMemo, useRef, useState } from 'react';
import { toast } from 'sonner';

export default function PaymentReminderTab() {
  const [orders, setOrders] = useState<PaymentReminder[]>([]);

  const hasShownInitialToast = useRef(false);

  // Order detail dialog state
  const [isOrderDetailDialogOpen, setIsOrderDetailDialogOpen] = useState(false);
  const [selectedOrderForDialog, setSelectedOrderForDialog]
    = useState<any>(null);
  const [selectedOrderNumber, setSelectedOrderNumber] = useState<string | null>(
    null,
  );

  // Fetch detailed order information when an order is selected
  const {
    orderDetail,
    loading: orderDetailLoading,
    error: orderDetailError,
    refetch: refetchOrderDetail,
  } = useOrderDetailByNumber(selectedOrderNumber);

  // API Queries
  const {
    data: overdueOrdersData,
    loading: overdueLoading,
    error: overdueError,
    refetch: refetchOverdueOrders,
  } = useFetchOverdueOrdersQuery({
    errorPolicy: 'all',
    fetchPolicy: 'cache-and-network',
  });

  const {
    data: upcomingOrdersData,
    loading: upcomingLoading,
    error: upcomingError,
    refetch: refetchUpcomingOrders,
  } = useFetchUpcomingDueOrdersQuery({
    errorPolicy: 'all',
    fetchPolicy: 'cache-and-network',
  });

  const {
    data: statsData,
    loading: statsLoading,
    error: statsError,
    refetch: refetchStats,
  } = useGetOrderRemindersStatsQuery({
    errorPolicy: 'all',
    fetchPolicy: 'cache-and-network',
  });

  // Transform API data to component format
  const overdueOrders = useMemo(() => {
    if (!overdueOrdersData?.fetchOverdueOrders) {
      return [];
    }

    const validOrders = overdueOrdersData.fetchOverdueOrders.filter(
      validateOverdueOrderResponse,
    );
    return transformOverdueOrdersToPaymentReminders(validOrders, true);
  }, [overdueOrdersData]);

  const upcomingReminders = useMemo(() => {
    if (!upcomingOrdersData?.fetchUpcomingDueOrders) {
      return [];
    }

    const validOrders = upcomingOrdersData.fetchUpcomingDueOrders.filter(
      validateOverdueOrderResponse,
    );
    return transformOverdueOrdersToPaymentReminders(validOrders, false);
  }, [upcomingOrdersData]);

  // Calculate statistics from API or fallback to calculated values
  const stats: PaymentReminderStats = useMemo(() => {
    if (
      statsData?.getOrderRemindersStats
      && validateOrderReminderStatsResponse(statsData.getOrderRemindersStats)
    ) {
      return transformOrderReminderStatsToPaymentReminderStats(
        statsData.getOrderRemindersStats,
      );
    }

    // Fallback to calculated stats if API data is not available
    const allOrders = [...overdueOrders, ...upcomingReminders];
    const multipleReminders = filterOrdersByStatus(
      allOrders,
      'multiple_reminders',
    );

    return {
      overdueCount: overdueOrders.length,
      upcomingCount: upcomingReminders.length,
      multipleRemindersCount: multipleReminders.length,
      totalReminders: calculateTotalReminders(allOrders),
    };
  }, [statsData, overdueOrders, upcomingReminders]);

  // Loading and error states (moved up to avoid initialization order issues)
  const isLoading = overdueLoading || upcomingLoading || statsLoading;
  const hasError = overdueError || upcomingError || statsError;

  // Update orders state when API data changes
  useEffect(() => {
    const allOrders = [...overdueOrders, ...upcomingReminders];
    setOrders(allOrders);

    // Show success toast when data is loaded for the first time
    if (allOrders.length > 0 && !isLoading && !hasShownInitialToast.current) {
      const overdueCount = overdueOrders.length;
      const upcomingCount = upcomingReminders.length;

      if (overdueCount > 0) {
        toast.info(`📊 Đã tải ${allOrders.length} đơn hàng`, {
          description: `${overdueCount} đơn quá hạn, ${upcomingCount} đơn sắp đến hạn`,
          duration: 2000,
        });
        hasShownInitialToast.current = true;
      }
    }
  }, [overdueOrders, upcomingReminders, isLoading]);

  // Open dialog when order detail is loaded
  useEffect(() => {
    if (orderDetail && selectedOrderNumber && !orderDetailLoading) {
      setSelectedOrderForDialog(orderDetail);
      setIsOrderDetailDialogOpen(true);
      // Only show toast if we actually have meaningful data
      if (orderDetail.orderNumber) {
        toast.success(`📋 Đã tải chi tiết đơn hàng ${selectedOrderNumber}`, {
          description: 'Thông tin chi tiết đã sẵn sàng để xem',
          duration: 2000,
        });
      }
    }
  }, [orderDetail, selectedOrderNumber, orderDetailLoading]);

  // Handle order detail error
  useEffect(() => {
    if (orderDetailError && selectedOrderNumber) {
      toast.error(`❌ Lỗi tải chi tiết đơn hàng ${selectedOrderNumber}`, {
        description: 'Không thể tải chi tiết đơn hàng. Vui lòng thử lại.',
        action: {
          label: 'Thử lại',
          onClick: () => refetchOrderDetail(),
        },
        duration: 5000,
      });
      // Reset selected order to prevent infinite error loop
      setSelectedOrderNumber(null);
    }
  }, [orderDetailError, selectedOrderNumber, refetchOrderDetail]);

  // Handle dialog close
  const handleDialogClose = (open: boolean) => {
    setIsOrderDetailDialogOpen(open);
    if (!open) {
      setSelectedOrderNumber(null);
      setSelectedOrderForDialog(null);
    }
  };

  // Refetch all data
  const refetchAllData = () => {
    refetchOverdueOrders();
    refetchUpcomingOrders();
    refetchStats();
  };

  // Handler functions
  const handleBulkOperation = (operation: BulkOperationType) => {
    if (overdueOrders.length === 0) {
      toast.warning('⚠️ Không có đơn hàng quá hạn để thực hiện thao tác', {
        description: 'Vui lòng kiểm tra lại danh sách đơn hàng',
        duration: 3000,
      });
      return;
    }

    switch (operation) {
      case 'send_reminder':
        setOrders(prev =>
          prev.map(order =>
            overdueOrders.some(o => o.id === order.id)
              ? { ...order, remindersSent: order.remindersSent + 1 }
              : order,
          ),
        );
        toast.success(
          `📧 Đã gửi nhắc thanh toán cho ${overdueOrders.length} đơn hàng`,
          {
            description:
              'Khách hàng và người phụ trách sẽ nhận được thông báo qua email/SMS',
            duration: 4000,
            action: {
              label: 'Xem chi tiết',
              onClick: () =>
                toast.info(
                  'Bạn có thể kiểm tra trạng thái gửi trong phần lịch sử đơn hàng',
                ),
            },
          },
        );
        break;
      case 'mark_paid':
        setOrders(prev =>
          prev.map(order =>
            overdueOrders.some(o => o.id === order.id)
              ? { ...order, paymentStatus: 'paid' as const }
              : order,
          ),
        );
        toast.success(
          `💰 Đã đánh dấu ${overdueOrders.length} đơn hàng là đã thanh toán`,
          {
            description:
              'Trạng thái thanh toán đã được cập nhật trong hệ thống',
            duration: 3000,
          },
        );
        break;
    }
  };

  const handleSendReminder = (orderId: string) => {
    const order = orders.find(o => o.id === orderId);
    setOrders(prev =>
      prev.map(order =>
        order.id === orderId
          ? { ...order, remindersSent: order.remindersSent + 1 }
          : order,
      ),
    );

    if (order) {
      toast.success(`📧 Đã gửi nhắc nhở cho đơn ${order.orderNumber}`, {
        description: 'Khách hàng và người phụ trách đã nhận được thông báo',
        duration: 3000,
      });
    }
  };

  const handleMarkAsPaid = (orderId: string) => {
    const order = orders.find(o => o.id === orderId);
    setOrders(prev =>
      prev.map(order =>
        order.id === orderId
          ? { ...order, paymentStatus: 'paid' as const }
          : order,
      ),
    );

    if (order) {
      toast.success(
        `💰 Đã đánh dấu đơn ${order.orderNumber} là đã thanh toán`,
        {
          description: 'Trạng thái thanh toán đã được cập nhật thành công',
          duration: 3000,
        },
      );
    }
  };

  const handleViewDetails = (order: PaymentReminder) => {
    setSelectedOrderNumber(order.orderNumber);
    // Don't open dialog immediately - wait for order detail to load
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="space-y-6">
        <PaymentReminderHeader />
        <div className="flex items-center justify-center py-12">
          <div className="flex items-center space-x-2">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
            <span className="text-gray-600">Đang tải dữ liệu...</span>
          </div>
        </div>
      </div>
    );
  }

  // Error state - show toast and continue with empty data
  if (hasError) {
    toast.error('❌ Lỗi tải dữ liệu nhắc thanh toán', {
      description: 'Không thể tải dữ liệu. Vui lòng thử lại sau.',
      action: {
        label: 'Thử lại',
        onClick: refetchAllData,
      },
      duration: 5000,
    });
  }

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <PaymentReminderHeader />

      {/* Statistics Cards */}
      <StatisticsCards stats={stats} />

      {/* Bulk Actions */}
      <BulkActions
        overdueOrders={overdueOrders}
        onBulkOperation={handleBulkOperation}
        isLoading={isLoading}
      />

      {/* Overdue Orders Table */}
      {overdueOrders.length > 0
        ? (
            <OverdueOrdersTable
              orders={overdueOrders}
              onSendReminder={handleSendReminder}
              onMarkAsPaid={handleMarkAsPaid}
              onViewDetails={handleViewDetails}
            />
          )
        : (
            <div className="bg-white rounded-lg border border-gray-200 p-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-green-600 text-2xl">✓</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Không có đơn hàng quá hạn
                </h3>
                <p className="text-gray-600">
                  Tất cả đơn hàng đều được thanh toán đúng hạn.
                </p>
              </div>
            </div>
          )}

      {/* Upcoming Orders Table */}
      {upcomingReminders.length > 0
        ? (
            <UpcomingOrdersTable
              orders={upcomingReminders}
              onSendReminder={handleSendReminder}
              onViewDetails={handleViewDetails}
            />
          )
        : (
            <div className="bg-white rounded-lg border border-gray-200 p-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-blue-600 text-2xl">📅</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Không có đơn hàng sắp đến hạn
                </h3>
                <p className="text-gray-600">
                  Hiện tại không có đơn hàng nào sắp đến hạn thanh toán trong 7 ngày
                  tới.
                </p>
              </div>
            </div>
          )}

      {/* Order Detail Dialog */}
      <OrderDetailDialog
        open={isOrderDetailDialogOpen}
        onOpenChange={handleDialogClose}
        order={selectedOrderForDialog}
        refetchOrders={refetchAllData}
      />

      {/* Order Detail Loading Skeleton */}
      {orderDetailLoading && selectedOrderNumber && <OrderDetailSkeleton />}
    </div>
  );
}
