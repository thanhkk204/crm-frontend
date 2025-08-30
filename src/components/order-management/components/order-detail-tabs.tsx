'use client';

import { Eye, FileText, History, MessageSquare, Package } from 'lucide-react';

type OrderDetailTabsProps = {
  activeTab: string;
  onTabChange: (tab: string) => void;
};

export const OrderDetailTabs = ({
  activeTab,
  onTabChange,
}: OrderDetailTabsProps) => {
  const tabs = [
    { id: 'overview', name: 'Tổng quan', icon: <Eye className="w-4 h-4" /> },
    { id: 'items', name: 'Sản phẩm', icon: <Package className="w-4 h-4" /> },
    { id: 'notes', name: 'Ghi chú', icon: <FileText className="w-4 h-4" /> },
    {
      id: 'messages',
      name: 'Tin nhắn',
      icon: <MessageSquare className="w-4 h-4" />,
    },
    { id: 'history', name: 'Lịch sử', icon: <History className="w-4 h-4" /> },
  ];

  return (
    <div className="border-b border-gray-200">
      <nav className="flex space-x-8 px-6">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`group inline-flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === tab.id
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <span
              className={
                activeTab === tab.id
                  ? 'text-blue-600'
                  : 'text-gray-400 group-hover:text-gray-500'
              }
            >
              {tab.icon}
            </span>
            <span>{tab.name}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};
