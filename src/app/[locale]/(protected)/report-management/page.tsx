'use client';

import { useOrderProvider } from '@/components/order-management/components/order-provider';
import CreateReportDialog from '@/components/report-management/create-report-dialog';
import CancellationReportTab from '@/components/report-management/report-cancellation-tab';
import ComparisonReportTab from '@/components/report-management/report-comparison-tab';
import CustomerReportTab from '@/components/report-management/report-customer-tab';
import ReportHeader from '@/components/report-management/report-header';
import InteractionReportTab from '@/components/report-management/report-interaction-tab';
import KpisReportTab from '@/components/report-management/report-kpis-tab';
import LeadReportTab from '@/components/report-management/report-lead-tab';
import OverviewReportTab from '@/components/report-management/report-overview-tab';
import PerformanceReportTab from '@/components/report-management/report-performance-tab';
import ProcessReportTab from '@/components/report-management/report-process-tab';
import RevenueReportTab from '@/components/report-management/report-revenue-tab';
import SettingsReportTab from '@/components/report-management/report-settings-tab';
import ReportTabs from '@/components/report-management/report-tabs';
import { Tabs, TabsContent } from '@/components/shadcn-ui/tabs';
import { useState } from 'react';

export default function AnalyticsDashboard() {
  const { activeTab, handleActiveTab } = useOrderProvider();
  const [isCreateReportDialogOpen, setIsCreateReportDialogOpen]
    = useState(false);

  const handleCreateReportClick = () => {
    setIsCreateReportDialogOpen(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20">
      <ReportHeader onCreateReportClick={handleCreateReportClick} />
      <ReportTabs activeTab={activeTab} setActiveTab={handleActiveTab} />
      <Tabs value={activeTab} className="w-full">
        <TabsContent value="customers">
          <CustomerReportTab />
        </TabsContent>
        <TabsContent value="revenue">
          <RevenueReportTab />
        </TabsContent>
        <TabsContent value="performance">
          <PerformanceReportTab />
        </TabsContent>
        <TabsContent value="process">
          <ProcessReportTab />
        </TabsContent>
        <TabsContent value="leads">
          <LeadReportTab />
        </TabsContent>
        <TabsContent value="cancellation">
          <CancellationReportTab />
        </TabsContent>
        <TabsContent value="interaction">
          <InteractionReportTab />
        </TabsContent>
        <TabsContent value="comparison">
          <ComparisonReportTab />
        </TabsContent>
        <TabsContent value="kpis">
          <KpisReportTab />
        </TabsContent>
        <TabsContent value="settings">
          <SettingsReportTab />
        </TabsContent>
        <TabsContent value="overview">
          <OverviewReportTab />
        </TabsContent>
      </Tabs>

      {/* Create Report Dialog */}
      <CreateReportDialog
        open={isCreateReportDialogOpen}
        onOpenChange={setIsCreateReportDialogOpen}
      />
    </div>
  );
}
