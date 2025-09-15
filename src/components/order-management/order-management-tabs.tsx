'use client';

import React, { useState } from 'react';
import { FiActivity, FiCodesandbox, FiShoppingCart } from 'react-icons/fi';
import { PiBellRingingThin } from 'react-icons/pi';
import PaymentReminderTab from '@/components/order-management/payment-reminder-tab';
import { TabItem, Tabs } from '@/components/ui/tabs';
import OrderListTab from './order-list-tab';
import OverviewTab from './overview-tab';
import ProductTab from './product-tab';

const OrderManagementTabs: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="mt-6">
      <Tabs>
        <TabItem
          active={activeTab === 'overview'}
          onClick={() => setActiveTab('overview')}
        >
          <div className="flex items-center gap-2">
            <FiActivity size={18} />
            <span>Tổng quan</span>
          </div>
        </TabItem>
        <TabItem
          active={activeTab === 'orders'}
          onClick={() => setActiveTab('orders')}
        >
          <div className="flex items-center gap-2">
            <FiShoppingCart size={18} />
            <span>Đơn hàng</span>
          </div>
        </TabItem>
        <TabItem
          active={activeTab === 'products'}
          onClick={() => setActiveTab('products')}
        >
          <div className="flex items-center gap-2">
            <FiCodesandbox size={18} />
            <span>Sản phẩm</span>
          </div>
        </TabItem>
        <TabItem
          active={activeTab === 'payment-reminders'}
          onClick={() => setActiveTab('payment-reminders')}
        >
          <div className="flex items-center gap-2">
            <PiBellRingingThin size={18} />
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
