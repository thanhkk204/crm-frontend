'use client';
import type { ApexOptions } from 'apexcharts';
import dynamic from 'next/dynamic';
import { useState } from 'react';

// Dynamic import để tránh lỗi SSR
const ApexChart = dynamic(() => import('react-apexcharts'), { ssr: false });

export default function LineChartOverview() {
  const [series] = useState<ApexAxisChartSeries>([
    {
      name: 'Doanh số đã đạt',
      color: '#6e5ffb',
      data: [31, 40, 28, 51, 42, 109, 100],
    },
    {
      name: 'Doanh số mục tiêu',
      data: [11, 32, 45, 32, 34, 52, 41],
      color: '#00c2f9',
    },
  ]);

  const [options] = useState<ApexOptions>({
    chart: {
      height: 350,
      type: 'area',
    },
    dataLabels: {
      enabled: false,
    },
    stroke: {
      curve: 'smooth',
    },
    xaxis: {
      type: 'datetime',
      categories: [
        '2018-09-19T00:00:00.000Z',
        '2018-09-19T01:30:00.000Z',
        '2018-09-19T02:30:00.000Z',
        '2018-09-19T03:30:00.000Z',
        '2018-09-19T04:30:00.000Z',
        '2018-09-19T05:30:00.000Z',
        '2018-09-19T06:30:00.000Z',
      ],
    },
    tooltip: {
      x: {
        format: 'dd/MM/yy HH:mm',
      },
    },
  });

  return (
    <ApexChart options={options} series={series} type="area" height={400} />
  );
}
