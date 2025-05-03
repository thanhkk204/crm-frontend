'use client';
import type { ChartConfig } from '../shadcn-ui/chart';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, XAxis } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '../shadcn-ui/chart';

const chartConfig = {
  desktop: {
    label: 'DOANH SỐ',
    color: '#001E8C',
  },
} satisfies ChartConfig;

const chartData = [
  { month: 'PB 2- 1', desktop: 186 },
  { month: 'PB2- 1', desktop: 305 },
  { month: 'PB 1 - 1', desktop: 237 },
  { month: 'PB 3 - 1', desktop: 73 },
  { month: 'PB 1 - 2', desktop: 209 },
  { month: 'PB 2- 1', desktop: 214 },
  { month: 'PB 2- 1', desktop: 233 },
];

const ChartLineBranch = () => {
  return (
    <ResponsiveContainer className="h-[300px]">
      <ChartContainer config={chartConfig}>
        <BarChart accessibilityLayer data={chartData}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="month"
            tickMargin={10}
          />
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent indicator="dashed" />}
          />
          <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
        </BarChart>
      </ChartContainer>
    </ResponsiveContainer>

  );
};

export default ChartLineBranch;
