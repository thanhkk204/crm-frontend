'use client';

import { GiftIcon, ReportIcon } from '@/components/icons';
import PaymentReminderTab from '@/components/order-management/payment-reminder-tab';
import { TabItem, Tabs } from '@/components/ui/tabs';
import React, { useState } from 'react';
import OrderListTab from './order-list-tab';
import OverviewTab from './overview-tab';
import ProductTab from './product-tab';

const OrderManagementTabs: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="mt-6">
      <Tabs>
        <TabItem active={activeTab === 'overview'} onClick={() => setActiveTab('overview')}>
          <div className="flex items-center gap-2">
            <ReportIcon size={18} />
            <span>Tổng quan</span>
          </div>
        </TabItem>
        <TabItem active={activeTab === 'orders'} onClick={() => setActiveTab('orders')}>
          <div className="flex items-center gap-2">
            <ReportIcon size={18} />
            <span>Đơn hàng</span>
          </div>
        </TabItem>
        <TabItem active={activeTab === 'products'} onClick={() => setActiveTab('products')}>
          <div className="flex items-center gap-2">
            <GiftIcon size={18} />
            <span>Sản phẩm</span>
          </div>
        </TabItem>
        <TabItem active={activeTab === 'payment-reminders'} onClick={() => setActiveTab('payment-reminders')}>
          <div className="flex items-center gap-2">
            <ReportIcon size={18} />
            <span>Nhắc thanh toán</span>
          </div>
        </TabItem>
      </Tabs>
      <div className="py-6">
        {activeTab === 'overview' && <OverviewTab />}
        {activeTab === 'orders' && <OrderListTab />}
        {activeTab === 'products' && <ProductTab />}
        {activeTab === 'payment-reminders' && <PaymentReminderTab />}
      </div>
    </div>
  );
};

export default OrderManagementTabs;
