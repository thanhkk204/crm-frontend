'use client';
import type { ExcelColumn } from '@/utils/exportToExcel';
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
import { aiSuggestions } from '@/configs/fake-data/customers-analytics-data';
import { useCustomerAnalyticsReal } from '@/hooks/customers/use-customer-analytics-real';
import { useCustomerFilters } from '@/hooks/customers/use-customer-filters';
import { useCustomerModals } from '@/hooks/customers/use-customer-modals';
import { exportToExcel } from '@/utils/exportToExcel';
import { useRef, useState } from 'react';
import * as XLSX from 'xlsx';

const CustomersPage = () => {
  const { customerModal, tierModal } = useCustomerModals();
  const { tierData } = useCustomerAnalyticsReal();
  const { filters, updateFilter } = useCustomerFilters();
  const [refreshKey, setRefreshKey] = useState(0);
  const [customerCount, setCustomerCount] = useState<number>(0);

  // Ref để lấy dữ liệu export từ CustomerListTab
  const exportDataRef = useRef<{ customers: any[]; columns: ExcelColumn[] } | null>(null);

  const handleCustomerCreated = () => {
    setRefreshKey(prev => prev + 1);
  };

  const handleDataLoaded = (count: number) => {
    setCustomerCount(count);
  };

  const handleTierClick = (tierName: string) => {
    // Toggle tier filter - if same tier is clicked, clear filter
    const newTierValue = filters.tier === tierName ? '' : tierName;
    updateFilter('tier', newTierValue);
    updateFilter('page', 1); // Reset to first page when filtering
  };

  const handleExportExcel = () => {
    if (exportDataRef.current) {
      const { customers, columns } = exportDataRef.current;
      exportToExcel(customers, columns, 'customers.xlsx');
    }
  };

  const handleExportCSV = () => {
    if (exportDataRef.current) {
      const { customers, columns } = exportDataRef.current;
      // Chuyển dữ liệu sang dạng array of array
      const worksheetData = [
        columns.map(col => col.label),
        ...customers.map(row => columns.map(col => row[col.key])),
      ];
      // Dùng xlsx để xuất CSV
      const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);
      const csv = XLSX.utils.sheet_to_csv(worksheet, { FS: ',', RS: '\r\n' });
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'customers.csv');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }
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
          onExportExcel={handleExportExcel}
          onExportCSV={handleExportCSV}
          recordCount={customerCount}
        />
      </div>

      <CustomerTierSection
        tierData={tierData}
        onOpenTierModal={tierModal.onOpen}
        activeTier={filters.tier}
        onTierClick={handleTierClick}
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
          <CustomerListTab
            refreshTrigger={refreshKey}
            exportDataRef={exportDataRef}
            onDataLoaded={handleDataLoaded}
            filters={filters}
            updateFilter={updateFilter}
          />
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
