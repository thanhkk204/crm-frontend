'use client';
import { ActionButtons } from '@/components/customers/action-buttons';
import { AISuggestionsSection } from '@/components/customers/sections/ai-suggestions-section';
import { CustomerTierSection } from '@/components/customers/sections/customer-tier-section';
import { CustomerAITab } from '@/components/customers/tabs/customer-ai-tab';
import { CustomerAnalysisTab } from '@/components/customers/tabs/customer-analysis-tab';
import { CustomerListTab } from '@/components/customers/tabs/customer-list-tab';
import TitleWithDescription from '@/components/design/title-with-description';
import { ModalCustomer } from '@/components/modal/customers/modal-customer';
import { ModalCustomerTier } from '@/components/modal/customers/modal-customer-tier';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/shadcn-ui/tabs';
import { aiSuggestions, tierData } from '@/configs/fake-data/customers-analytics-data';
import { useCustomerModals } from '@/hooks/customers/use-customer-modals';
import { useState } from 'react';

const CustomersPage = () => {
  const { customerModal, tierModal } = useCustomerModals();
  const [refreshKey, setRefreshKey] = useState(0);

  const handleCustomerCreated = () => {
    // Callback sau khi tạo customer thành công
    // Trigger refresh của CustomerListTab
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="w-full space-y-6">
      {/* Header with title and action buttons */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <TitleWithDescription
          title="Chăm sóc khách hàng"
          description="Quản lý thông tin chi tiết và hành vi khách hàng"
          className="mb-0"
        />
        <ActionButtons
          onAddCustomerAction={customerModal.onOpen}
        />
      </div>

      <CustomerTierSection
        tierData={tierData}
        onOpenTierModal={tierModal.onOpen}
      />

      <AISuggestionsSection
        aiSuggestions={aiSuggestions}
      />

      <Tabs defaultValue="list">
        <TabsList>
          <TabsTrigger value="list">
            🗂️ Danh sách
          </TabsTrigger>
          <TabsTrigger value="analysis">
            📊 Phân tích
          </TabsTrigger>
          <TabsTrigger value="ai">
            🤖 AI Insights
          </TabsTrigger>
        </TabsList>

        <TabsContent value="list">
          <CustomerListTab refreshTrigger={refreshKey} />
        </TabsContent>

        <TabsContent value="analysis">
          <CustomerAnalysisTab />
        </TabsContent>

        <TabsContent value="ai">
          <CustomerAITab />
        </TabsContent>
      </Tabs>

      <ModalCustomer
        open={customerModal.isOpen}
        onClose={customerModal.onClose}
        onSuccess={handleCustomerCreated}
      />

      <ModalCustomerTier open={tierModal.isOpen} onClose={tierModal.onClose} />
    </div>
  );
};

export default CustomersPage;
