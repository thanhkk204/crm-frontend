/* eslint-disable style/indent */
'use client';

import type { PaymentMethod } from '@/types/order';
import { OrderStateEnum, useUpdateOrderMutation } from '@/generated/graphql';
import { OrderState, PAYMENT_METHOD_LABELS } from '@/types/order';
import { X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { OrderDetailTabs } from './components/order-detail-tabs';
import { OrderHistoryTab } from './components/order-history-tab';
import { OrderItemsTab } from './components/order-items-tab';
import { OrderMessagesTab } from './components/order-messages-tab';
import { OrderNotesTab } from './components/order-notes-tab';
import { OrderOverviewTab } from './components/order-overview-tab';
import { Button } from './components/ui/button';

// Types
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

type OrderDetailModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  order: Order | null;
  onUpdate?: (orderId: string, updates: any) => void;
  refetchOrders?: () => void;
};

// Dialog Components
const NonModalDialog = ({ open, children }: { open: boolean; onOpenChange: (_open: boolean) => void; children: React.ReactNode }) => {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-6xl w-full max-h-screen overflow-hidden flex flex-col">
        {children}
      </div>
    </div>
  );
};

const DialogContent = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  return <div className={className}>{children}</div>;
};

const DialogHeader = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  return (
    <div className={`flex items-center justify-between p-6 border-b border-gray-200 ${className || ''}`}>
      {children}
    </div>
  );
};

const DialogTitle = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  return <h2 className={`text-xl font-semibold text-gray-900 ${className || ''}`}>{children}</h2>;
};

const DialogBody = ({ children }: { children: React.ReactNode }) => {
  return <div className="flex-1 overflow-y-auto">{children}</div>;
};

const DialogFooter = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex items-center justify-end space-x-3 p-6 border-t border-gray-200">
      {children}
    </div>
  );
};

export default function OrderDetailModal({
  open,
  onOpenChange,
  order,
  onUpdate,
}: OrderDetailModalProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [newNote, setNewNote] = useState('');
  const [newMessage, setNewMessage] = useState('');
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [statusChange, setStatusChange] = useState({
    newStatus: '',
    reason: '',
  });
  const [showRefundModal, setShowRefundModal] = useState(false);
  const [refundData, setRefundData] = useState({
    amount: 0,
    method: 'transfer',
    reason: '',
    notes: '',
  });

  const [orderState, setOrderState] = useState<Order | null>(order);

  // Đồng bộ lại khi prop order thay đổi (mở dialog mới)
  useEffect(() => {
    setOrderState(order);
  }, [order]);

  const [updateOrder] = useUpdateOrderMutation();

  // Create mapping between OrderStateEnum and display labels
  const ORDER_STATE_ENUM_LABELS: Record<OrderStateEnum, string> = {
    [OrderStateEnum.DRAFT]: 'Nháp',
    [OrderStateEnum.PENDING]: 'Chờ xác nhận',
    [OrderStateEnum.CONFIRMED]: 'Đã xác nhận',
    [OrderStateEnum.CANCELLED]: 'Đã hủy',
    [OrderStateEnum.COMPLETED]: 'Hoàn thành',
  };

  // Derived data from the real order
  const orderDetails = {
    customerEmail: orderState?.customerEmail || '',
    customerCompany: 'ABC Corp', // This would come from real data if available
    subtotal: orderState ? Number.parseFloat(orderState.totalAmount.replace(/\D/g, '')) : 0,
    discount: 0, // This would come from real data if available
    tax: 0, // This would come from real data if available
    total: orderState ? Number.parseFloat(orderState.totalAmount.replace(/\D/g, '')) : 0,
    paymentMethod: orderState ? PAYMENT_METHOD_LABELS[orderState.paymentStatus] : '',
    isOverdue: orderState?.dueDate === 'Quá hạn',
    isVip: false, // This would come from real data if available
    tags: [], // This would come from real data if available
    remindersSent: 0, // This would come from real data if available
    deadline: orderState?.dueDate !== 'Quá hạn' ? new Date().toISOString() : null,
    products: [
      {
        name: orderState?.product || 'Sản phẩm không xác định',
        code: 'CRM-001',
        category: 'Tư vấn',
        unitPrice: orderState ? Number.parseFloat(orderState.totalAmount.replace(/\D/g, '')) : 0,
        quantity: 1,
        totalPrice: orderState ? Number.parseFloat(orderState.totalAmount.replace(/\D/g, '')) : 0,
        notes: orderState?.note || '',
      },
    ],
    notes: [
      {
        id: 1,
        content: orderState?.note || 'Không có ghi chú',
        type: 'internal' as const,
        createdAt: new Date().toISOString(),
        createdBy: 'Nguyễn Sales Manager',
        isEditable: true,
      },
    ],
    zaloMessages: [
      {
        id: 1,
        content: 'Chào anh, em muốn mua gói tư vấn CRM nâng cao',
        direction: 'incoming' as const,
        timestamp: new Date().toISOString(),
        sender: orderState?.customerName || 'Khách hàng',
        isRead: true,
      },
    ],
    history: [
      {
        id: 1,
        action: 'created',
        timestamp: new Date().toISOString(),
        performedBy: 'Nguyễn Sales Manager',
        details: 'Tạo đơn hàng mới',
      },
    ],
    upsellSuggestions: [
      {
        name: 'Gói Tư Vấn CRM - Premium',
        basePrice: 5000000,
      },
    ],
    crosssellSuggestions: [
      {
        name: 'Phần Mềm ERP',
        basePrice: 15000000,
      },
    ],
  };

  const formatCurrency = (amount: number) => {
    return `${amount.toLocaleString('vi-VN')} đ`;
  };

  const getStatusColor = (status: OrderState) => {
    switch (status) {
      case OrderState.DRAFT: return 'bg-gray-100 text-gray-800 border-gray-200';
      case OrderState.PENDING: return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case OrderState.CONFIRMED: return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case 'unpaid': return 'bg-red-100 text-red-800 border-red-200';
      case 'partial': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'paid': return 'bg-green-100 text-green-800 border-green-200';
      case 'refunded': return 'bg-orange-100 text-orange-800 border-orange-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPaymentStatusText = (status: string) => {
    const statusMap: { [key: string]: string } = {
      unpaid: 'Chưa thanh toán',
      partial: 'Thanh toán một phần',
      paid: 'Đã thanh toán',
      refunded: 'Đã hoàn tiền',
    };
    return statusMap[status] || status;
  };

  const calculateTimeRemaining = (deadline: string) => {
    const now = new Date();
    const deadlineDate = new Date(deadline);
    const diff = deadlineDate.getTime() - now.getTime();

    if (diff <= 0) {
      return 'Quá hạn';
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    if (days > 0) {
      return `Còn ${days} ngày ${hours} giờ`;
    }
    return `Còn ${hours} giờ`;
  };

  const handleStatusChange = async () => {
    if (!statusChange.newStatus || !orderState) {
      return;
    }

    try {
      // Validate that the new status is a valid OrderStateEnum value
      const validStates = Object.values(OrderStateEnum);
      if (!validStates.includes(statusChange.newStatus as OrderStateEnum)) {
        console.error('Invalid order state:', statusChange.newStatus);
        return;
      }

      await updateOrder({
        variables: {
          updateOrderId: orderState.id,
          data: {
            state: statusChange.newStatus as OrderStateEnum,
            note: statusChange.reason || orderState.note || '',
          },
        },
      });

      // Cập nhật trạng thái mới cho orderState (UI dialog)
      setOrderState(prev =>
        prev
          ? {
            ...prev,
            status: statusChange.newStatus as OrderState,
            note: statusChange.reason || prev.note || '',
          }
          : prev,
      );

      if (onUpdate) {
        const historyEntry = {
          id: Date.now(),
          action: 'status_changed',
          timestamp: new Date().toISOString(),
          performedBy: 'Nguyễn Sales Manager',
          oldValue: orderState.status,
          newValue: statusChange.newStatus,
          reason: statusChange.reason,
        };

        const updates = {
          status: statusChange.newStatus as OrderState,
          history: [...orderDetails.history, historyEntry],
          updatedAt: new Date().toISOString(),
        };

        onUpdate(orderState.id, updates);
      }

      // Hiển thị toast thành công
      toast.success('Cập nhật trạng thái đơn hàng thành công!', {
        description: `Đã thay đổi từ "${ORDER_STATE_ENUM_LABELS[orderState.status as unknown as OrderStateEnum] || orderState.status}" thành "${ORDER_STATE_ENUM_LABELS[statusChange.newStatus as OrderStateEnum] || statusChange.newStatus}"`,
        duration: 3000,
      });
    } catch (error) {
      console.error('Error updating order status:', error);

      // Hiển thị toast lỗi
      toast.error('Có lỗi xảy ra khi cập nhật trạng thái', {
        description: 'Vui lòng thử lại sau',
        duration: 4000,
      });
    }

    setShowStatusModal(false);
    setStatusChange({ newStatus: '', reason: '' });
  };

  const handleAddNote = () => {
    if (!newNote.trim() || !order || !onUpdate) {
      return;
    }

    const note = {
      id: Date.now(),
      content: newNote,
      type: 'internal' as const,
      createdAt: new Date().toISOString(),
      createdBy: 'Nguyễn Sales Manager',
      isEditable: true,
    };

    const updates = {
      notes: [...orderDetails.notes, note],
      updatedAt: new Date().toISOString(),
    };

    onUpdate(order.id, updates);
    setNewNote('');

    // Hiển thị toast thành công
    toast.success('Thêm ghi chú thành công!', {
      duration: 2000,
    });
  };

  const handleSendMessage = () => {
    if (!newMessage.trim() || !order || !onUpdate) {
      return;
    }

    const message = {
      id: Date.now(),
      content: newMessage,
      direction: 'outgoing' as const,
      timestamp: new Date().toISOString(),
      sender: 'Nguyễn Sales Manager',
      isRead: false,
    };

    const updates = {
      zaloMessages: [...orderDetails.zaloMessages, message],
      updatedAt: new Date().toISOString(),
    };

    onUpdate(order.id, updates);
    setNewMessage('');

    // Hiển thị toast thành công
    toast.success('Gửi tin nhắn thành công!', {
      duration: 2000,
    });
  };

  const handleRefund = async () => {
    if (!order) {
      return;
    }

    try {
      // Update order status to cancelled if full refund
      if (refundData.amount === orderDetails.total) {
        await updateOrder({
          variables: {
            updateOrderId: order.id,
            data: { state: 'CANCELLED' as any },
          },
        });
      }

      if (onUpdate) {
        const historyEntry = {
          id: Date.now(),
          action: 'refunded',
          timestamp: new Date().toISOString(),
          performedBy: 'Nguyễn Sales Manager',
          details: `Hoàn ${formatCurrency(refundData.amount)} qua ${refundData.method}`,
          reason: refundData.reason,
        };

        const updates = {
          status: refundData.amount === orderDetails.total ? 'cancelled' : order.status,
          paymentStatus: refundData.amount === orderDetails.total ? 'refunded' : 'partial',
          history: [...orderDetails.history, historyEntry],
          updatedAt: new Date().toISOString(),
        };

        onUpdate(order.id, updates);
      }

      // Hiển thị toast thành công
      toast.success('Xử lý hoàn tiền thành công!', {
        description: `Đã hoàn ${formatCurrency(refundData.amount)} qua ${refundData.method}`,
        duration: 3000,
      });
    } catch (error) {
      console.error('Error processing refund:', error);

      // Hiển thị toast lỗi
      toast.error('Có lỗi xảy ra khi xử lý hoàn tiền', {
        description: 'Vui lòng thử lại sau',
        duration: 4000,
      });
    }

    setShowRefundModal(false);
    setRefundData({ amount: 0, method: 'transfer', reason: '', notes: '' });
  };

  const handleStatusChangeUpdate = (field: 'newStatus' | 'reason', value: string) => {
    setStatusChange(prev => ({ ...prev, [field]: value }));
  };

  const handleRefundDataChange = (field: keyof typeof refundData, value: string | number) => {
    setRefundData(prev => ({ ...prev, [field]: value }));
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <OrderOverviewTab
            order={order}
            orderDetails={orderDetails}
            formatCurrency={formatCurrency}
            getStatusColor={getStatusColor}
            getPaymentStatusColor={getPaymentStatusColor}
            getPaymentStatusText={getPaymentStatusText}
            calculateTimeRemaining={calculateTimeRemaining}
            onShowStatusModal={() => setShowStatusModal(true)}
            onShowRefundModal={() => setShowRefundModal(true)}
          />
        );
      case 'items':
        return <OrderItemsTab orderDetails={orderDetails} formatCurrency={formatCurrency} />;
      case 'notes':
        return (
          <OrderNotesTab
            orderDetails={orderDetails}
            newNote={newNote}
            onNewNoteChange={setNewNote}
            onAddNote={handleAddNote}
          />
        );
      case 'messages':
        return (
          <OrderMessagesTab
            orderDetails={orderDetails}
            newMessage={newMessage}
            onNewMessageChange={setNewMessage}
            onSendMessage={handleSendMessage}
          />
        );
      case 'history':
        return <OrderHistoryTab orderDetails={orderDetails} />;
      default:
        return (
          <OrderOverviewTab
            order={order}
            orderDetails={orderDetails}
            formatCurrency={formatCurrency}
            getStatusColor={getStatusColor}
            getPaymentStatusColor={getPaymentStatusColor}
            getPaymentStatusText={getPaymentStatusText}
            calculateTimeRemaining={calculateTimeRemaining}
            onShowStatusModal={() => setShowStatusModal(true)}
            onShowRefundModal={() => setShowRefundModal(true)}
          />
        );
    }
  };

  if (!orderState) {
    return null;
  }

  return (
    <>
      <NonModalDialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-hidden flex flex-col">
          <DialogHeader className="flex-row items-center justify-between space-y-0 pb-4 border-b border-gray-200">
            <div>
              <DialogTitle className="text-lg font-semibold text-gray-900">
                Chi tiết đơn hàng
              </DialogTitle>
              <p className="text-sm text-gray-600 mt-1">{order?.orderNumber}</p>
            </div>
            <button
              onClick={() => onOpenChange(false)}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </DialogHeader>

          <DialogBody>
            <OrderDetailTabs activeTab={activeTab} onTabChange={setActiveTab} />
            <div className="min-h-[400px] overflow-y-auto">{renderTabContent()}</div>
          </DialogBody>

          <DialogFooter>
            <div className="flex items-center w-full justify-between">
              <div className="flex space-x-2">
                <Button variant="outline" onClick={() => setShowStatusModal(true)}>
                  Cập nhật trạng thái
                </Button>
                <Button variant="outline">
                  Xuất hóa đơn
                </Button>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" onClick={() => onOpenChange(false)}>
                  Đóng
                </Button>
                <Button>
                  Lưu thay đổi
                </Button>
              </div>
            </div>
          </DialogFooter>
        </DialogContent>
      </NonModalDialog>

      {/* Status Change Modal */}
      {showStatusModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999]">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Cập nhật trạng thái</h3>

              <div className="space-y-4">
                <div>
                  <label htmlFor="status-select" className="block text-sm font-medium text-gray-700 mb-2">
                    Trạng thái mới
                  </label>
                  <select
                    id="status-select"
                    value={statusChange.newStatus}
                    onChange={e => handleStatusChangeUpdate('newStatus', e.target.value)}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  >
                    <option value="">Chọn trạng thái</option>
                    {Object.values(OrderStateEnum).map(state => (
                      <option key={state} value={state}>
                        {ORDER_STATE_ENUM_LABELS[state] || state}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="status-reason" className="block text-sm font-medium text-gray-700 mb-2">
                    Lý do thay đổi
                  </label>
                  <textarea
                    id="status-reason"
                    value={statusChange.reason}
                    onChange={e => handleStatusChangeUpdate('reason', e.target.value)}
                    placeholder="Nhập lý do thay đổi trạng thái..."
                    rows={3}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end space-x-3 mt-6">
                <Button
                  variant="outline"
                  onClick={() => setShowStatusModal(false)}
                >
                  Hủy
                </Button>
                <Button
                  onClick={handleStatusChange}
                  disabled={!statusChange.newStatus}
                >
                  Cập nhật
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Refund Modal */}
      {showRefundModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999]">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Hoàn tiền/Hủy đơn</h3>

              <div className="space-y-4">
                <div>
                  <label htmlFor="refund-amount" className="block text-sm font-medium text-gray-700 mb-2">
                    Số tiền hoàn (VNĐ)
                  </label>
                  <input
                    id="refund-amount"
                    type="number"
                    min="0"
                    max={orderDetails.total}
                    value={refundData.amount}
                    onChange={e => handleRefundDataChange('amount', Number.parseFloat(e.target.value) || 0)}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                    placeholder={`Tối đa: ${formatCurrency(orderDetails.total)}`}
                  />
                </div>

                <div>
                  <label htmlFor="refund-method" className="block text-sm font-medium text-gray-700 mb-2">
                    Phương thức hoàn
                  </label>
                  <select
                    id="refund-method"
                    value={refundData.method}
                    onChange={e => handleRefundDataChange('method', e.target.value)}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  >
                    <option value="transfer">Chuyển khoản</option>
                    <option value="cash">Tiền mặt</option>
                    <option value="voucher">Voucher</option>
                    <option value="custom">Tùy chỉnh</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="refund-reason" className="block text-sm font-medium text-gray-700 mb-2">
                    Lý do hoàn/hủy
                  </label>
                  <textarea
                    id="refund-reason"
                    value={refundData.reason}
                    onChange={e => handleRefundDataChange('reason', e.target.value)}
                    placeholder="Khách hủy, Sai hợp đồng, Chưa thanh toán..."
                    rows={3}
                    className="w-full border border-gray-300 rounded px-3 py-2"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end space-x-3 mt-6">
                <Button
                  variant="outline"
                  onClick={() => setShowRefundModal(false)}
                >
                  Hủy
                </Button>
                <Button
                  variant="destructive"
                  onClick={handleRefund}
                  disabled={refundData.amount <= 0 || !refundData.reason}
                >
                  Xác nhận hoàn tiền
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
