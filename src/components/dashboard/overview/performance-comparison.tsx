'use client';

import { useState } from 'react';
import { SelectField } from '@/components/custom-fields/select-field';
import ComparisonPanel from '@/components/design/comparison-panel';
import TextWithIcon from '@/components/design/text-with-icon';

import { Card } from '@/components/shadcn-ui/card';

const filterOptions = [
  { label: 'Tháng trước', value: 'lastMonth' },
  { label: 'Quý trước', value: 'lastQuarter' },
  { label: 'Năm trước', value: 'lastYear' },
  { label: 'Cùng kỳ năm trước', value: 'samePeriodLastYear' },
];

type ComparisonData = {
  metric: string;
  current: string;
  previous: string;
  change: number;
  trend: string;
};

const fakeDataByFilter: Record<string, ComparisonData[]> = {
  lastMonth: [
    { metric: 'Doanh thu', current: '2.8 tỷ', previous: '2.5 tỷ', change: 12.0, trend: 'up' },
    { metric: 'Leads mới', current: '245', previous: '230', change: 6.5, trend: 'up' },
    { metric: 'Tỷ lệ chuyển đổi', current: '23.5%', previous: '25.1%', change: -6.4, trend: 'down' },
    { metric: 'Đơn hàng', current: '56', previous: '48', change: 16.7, trend: 'up' },
  ],
  lastQuarter: [
    { metric: 'Doanh thu', current: '8.1 tỷ', previous: '7.2 tỷ', change: 12.5, trend: 'up' },
    { metric: 'Leads mới', current: '700', previous: '650', change: 7.7, trend: 'up' },
    { metric: 'Tỷ lệ chuyển đổi', current: '22.1%', previous: '23.0%', change: -3.9, trend: 'down' },
    { metric: 'Đơn hàng', current: '170', previous: '150', change: 13.3, trend: 'up' },
  ],
  lastYear: [
    { metric: 'Doanh thu', current: '32 tỷ', previous: '29 tỷ', change: 10.3, trend: 'up' },
    { metric: 'Leads mới', current: '2800', previous: '2600', change: 7.7, trend: 'up' },
    { metric: 'Tỷ lệ chuyển đổi', current: '24.0%', previous: '25.5%', change: -5.9, trend: 'down' },
    { metric: 'Đơn hàng', current: '680', previous: '600', change: 13.3, trend: 'up' },
  ],
  samePeriodLastYear: [
    { metric: 'Doanh thu', current: '2.3 tỷ', previous: '2.1 tỷ', change: 9.5, trend: 'up' },
    { metric: 'Leads mới', current: '210', previous: '200', change: 5.0, trend: 'up' },
    { metric: 'Tỷ lệ chuyển đổi', current: '21.5%', previous: '22.0%', change: -2.3, trend: 'down' },
    { metric: 'Đơn hàng', current: '50', previous: '45', change: 11.1, trend: 'up' },
  ],
};

const PerformanceComparison = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>('lastMonth');
  const handleFilterChange = (value: string | number | boolean | undefined) => {
    if (typeof value === 'string') {
      setSelectedFilter(value);
    }
  };
  const comparisonDataPanel = fakeDataByFilter[selectedFilter] || [];
  return (
    <Card className="rounded-lg p-4 space-y-5">
      <div className="flex items-center gap-4 justify-between">
        <TextWithIcon
          title="So sánh hiệu suất"
          icon="IconTrendingUp"
          classNameTitle="text-lg font-bold"
        />
        <SelectField
          options={filterOptions.map(opt => ({ label: opt.label, value: opt.value }))}
          placeholder="Chọn bộ lọc"
          classWapper="w-[180px]"
          selected={selectedFilter}
          onChangeSelected={handleFilterChange}
        />
      </div>
      <div className="grid grid-cols-4 gap-4 w-full">
        {comparisonDataPanel.map((item: ComparisonData, index: number) => {
          const key = `${index}`;
          return (
            <ComparisonPanel
              key={key}
              {...item}
              title={item?.metric}
              trend={item?.trend as any}
            />
          );
        })}
      </div>
    </Card>
  );
};

export default PerformanceComparison;
