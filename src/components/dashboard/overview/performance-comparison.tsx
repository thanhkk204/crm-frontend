'use client';

import { SelectField } from '@/components/custom-fields/select-field';
import ComparisonPanel from '@/components/design/comparison-panel';
import TextWithIcon from '@/components/design/text-with-icon';
import { Card } from '@/components/shadcn-ui/card';

const comparisonDataPanel = [
  {
    metric: 'Doanh thu',
    current: '2.8 tỷ',
    previous: '2.5 tỷ',
    change: 12.0,
    trend: 'up',
  },
  {
    metric: 'Leads mới',
    current: '245',
    previous: '230',
    change: 6.5,
    trend: 'up',
  },
  {
    metric: 'Tỷ lệ chuyển đổi',
    current: '23.5%',
    previous: '25.1%',
    change: -6.4,
    trend: 'down',
  },
  {
    metric: 'Đơn hàng',
    current: '56',
    previous: '48',
    change: 16.7,
    trend: 'up',
  },
];

const PerformanceComparison = () => {
  return (
    <Card className="rounded-lg p-4 space-y-5">
      <div className="flex items-center gap-4 justify-between">
        <TextWithIcon
          title="So sánh hiệu suất"
          icon="IconTrendingUp"
          classNameTitle="text-lg font-bold"
        />
        <SelectField
          options={[]}
          placeholder="Chọn năm"
          classWapper="w-[150px]"
        />
      </div>
      <div className="grid grid-cols-4 gap-4 w-full">
        {comparisonDataPanel.map((item, index) => {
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
