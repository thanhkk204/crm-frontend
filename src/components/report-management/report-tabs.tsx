'use client';

import { Tabs, TabsList, TabsTrigger } from '@/components/shadcn-ui/tabs';

type ReportTabsProps = {
  activeTab: string;
  setActiveTab: (tab: string) => void;
};

export default function ReportTabs({
  activeTab,
  setActiveTab,
}: ReportTabsProps) {
  const tabs = [
    { value: 'overview', label: 'Tổng quan' },
    { value: 'revenue', label: 'Doanh số' },
    { value: 'performance', label: 'Hiệu suất' },
    { value: 'process', label: 'Quy trình' },
    { value: 'leads', label: 'Nguồn Lead' },
    { value: 'cancellation', label: 'Hủy đơn' },
    { value: 'customers', label: 'Khách hàng' },
    { value: 'interaction', label: 'Tương tác' },
    { value: 'comparison', label: 'So sánh' },
    { value: 'kpis', label: 'KPIs' },
    { value: 'settings', label: 'Tùy chỉnh' },
  ];

  return (
    <div className="bg-white/60 backdrop-blur-sm border-b border-slate-200/60 px-6">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-11 bg-transparent h-auto p-0 gap-1">
          {tabs.map(tab => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className="data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:border-b-2 data-[state=active]:border-blue-600 rounded-t-lg rounded-b-none py-4 px-3 text-sm font-medium transition-all duration-200 hover:bg-white/50"
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
    </div>
  );
}
