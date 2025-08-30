'use client';

import type { ChartConfig } from '../shadcn-ui/chart';

import * as React from 'react';
import { Label, Legend, Pie, PieChart } from 'recharts';
import {
  ChartContainer,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from '../shadcn-ui/chart';

const chartData = [
  { browser: 'chrome', visitors: 70, fill: '#00C763' },
  { browser: 'safari', visitors: 0, fill: 'var(--color-safari)' },
];

const chartConfig = {
  chrome: {
    label: 'Doanh thu mục tiêu cá nhân',
    color: 'hsl(var(--chart-1))',
  },
  safari: {
    label: 'Doanh thu cá nhân đã hoàn thành',
    color: 'hsl(var(--chart-2))',
  },
} satisfies ChartConfig;

export function PieChartDashboardSale() {
  const totalVisitors = React.useMemo(() => {
    return chartData.reduce((acc, curr) => acc + curr.visitors, 0);
  }, []);

  return (
    <ChartContainer
      config={chartConfig}
      className="mx-auto aspect-square max-h-[360px]"
    >
      <PieChart>
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent hideLabel />}
        />
        <Pie
          data={chartData}
          dataKey="visitors"
          nameKey="browser"
          innerRadius={60}
          strokeWidth={5}
        >
          <Label
            content={({ viewBox }) => {
              if (viewBox && 'cx' in viewBox && 'cy' in viewBox) {
                return (
                  <text
                    x={viewBox.cx}
                    y={viewBox.cy}
                    textAnchor="middle"
                    dominantBaseline="middle"
                  >
                    <tspan
                      x={viewBox.cx}
                      y={viewBox.cy}
                      className="fill-foreground text-3xl font-bold"
                    >
                      {totalVisitors}
                      %
                    </tspan>
                  </text>
                );
              }
              return undefined;
            }}
          />
        </Pie>
        <Legend content={<ChartLegendContent />} />
      </PieChart>
    </ChartContainer>
  );
}
