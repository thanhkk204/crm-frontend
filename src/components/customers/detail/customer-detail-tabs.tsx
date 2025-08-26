/* eslint-disable style/indent */
'use client';

import { Button } from '@/components/shadcn-ui/button';
import { CreditCard, FileText, User } from 'lucide-react';

type TabItem = {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
};

type CustomerDetailTabsProps = {
  activeTab: string;
  onTabChange: (tabId: string) => void;
};

const tabs: TabItem[] = [
  {
    id: 'details',
    label: 'Chi tiết khách hàng',
    icon: User,
  },
  // {
  //   id: 'interactions',
  //   label: 'Lịch sử tương tác',
  //   icon: History,
  // },
  {
    id: 'orders',
    label: 'Lịch sử mua hàng',
    icon: CreditCard,
  },
  {
    id: 'notes',
    label: 'Ghi chú',
    icon: FileText,
  },
  // {
  //   id: 'ai-suggestions',
  //   label: 'AI gợi ý',
  //   icon: Zap,
  // },
];

export default function CustomerDetailTabs({
  activeTab,
  onTabChange,
}: CustomerDetailTabsProps) {
  return (
    <div className="border-b border-gray-200 mb-6">
      <nav className="-mb-px flex space-x-8">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <Button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 transition-colors bg-transparent hover:bg-transparent shadow-none rounded-none ${isActive
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </Button>
          );
        })}
      </nav>
    </div>
  );
}
