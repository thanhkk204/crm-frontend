'use client';
import OrderManagementHeader from '@/components/order-management/order-management-header';
import OrderManagementTabs from '@/components/order-management/order-management-tabs';

const OrderManagement = () => {
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <OrderManagementHeader />
      <OrderManagementTabs />
    </div>
  );
};

export default OrderManagement;
