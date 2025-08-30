'use client';

import type { CustomerDisplayData } from '@/hooks/customers/use-customer-data';
import {
  DialogBody,
  DialogContent,
  DialogHeader,
  DialogTitle,
  NonModalDialog,
} from '@/components/shadcn-ui/dialog';
import { useState } from 'react';
import CustomerDetailTabs from './customer-detail-tabs';
import CustomerHeader from './customer-header';
import CustomerAiTab from './tabs/customer-ai-tab';
import CustomerInteractionsTab from './tabs/customer-interactions-tab';
import CustomerNotesTab from './tabs/customer-notes-tab';
import CustomerOrdersTab from './tabs/customer-orders-tab';
import CustomerOverviewTab from './tabs/customer-overview-tab';

type CustomerDetailModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  customer?: CustomerDisplayData;
  onEdit?: (customer: CustomerDisplayData) => void;
  onDelete?: (customer: CustomerDisplayData) => void;
  onViewOrders?: (customer: CustomerDisplayData) => void;
};

export default function CustomerDetailModal({
  open,
  onOpenChange,
  customer,
}: CustomerDetailModalProps) {
  const [activeTab, setActiveTab] = useState('details');

  if (!customer) {
    return null;
  }

  const handleAddInteraction = () => {
    // TODO: Implement add interaction
    console.warn('Add interaction');
  };

  const handleAddNote = () => {
    // TODO: Implement add note
    console.warn('Add note');
  };

  const handleRefreshSuggestions = () => {
    // TODO: Implement refresh AI suggestions
    console.warn('Refresh AI suggestions');
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'details':
        return <CustomerOverviewTab customer={customer} />;
      case 'interactions':
        return (
          <CustomerInteractionsTab onAddInteraction={handleAddInteraction} />
        );
      case 'orders':
        return <CustomerOrdersTab customer={customer} />;
      case 'notes':
        return (
          <CustomerNotesTab onAddNote={handleAddNote} customer={customer} />
        );
      case 'ai-suggestions':
        return (
          <CustomerAiTab
            customer={customer}
            onRefreshSuggestions={handleRefreshSuggestions}
          />
        );
      default:
        return <CustomerOverviewTab customer={customer} />;
    }
  };

  return (
    <NonModalDialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="flex flex-row items-center justify-between space-y-0 pb-4 border-b border-gray-200">
          <DialogTitle className="text-lg font-semibold text-gray-900">
            Chi tiết khách hàng
          </DialogTitle>
        </DialogHeader>

        <DialogBody>
          <CustomerHeader customer={customer} />

          <CustomerDetailTabs
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />

          <div className="min-h-[400px]">{renderTabContent()}</div>
        </DialogBody>
        {/*
        <DialogFooter>
          <div className="flex items-center w-full">
            <div className="flex space-x-2">
              <Button variant="outline" onClick={() => onEdit?.(customer)}>
                Chỉnh sửa
              </Button>
              <Button variant="destructive" onClick={() => onDelete?.(customer)}>
                Xóa khách hàng
              </Button>
            </div>
          </div>
        </DialogFooter> */}
      </DialogContent>
    </NonModalDialog>
  );
}
