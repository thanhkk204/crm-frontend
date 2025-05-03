/* eslint-disable jsx-a11y/click-events-have-key-events */
'use client';
import DashboardCEO from '@/components/dashboard/dashboard-ceo';
import DashboardSaleLeader from '@/components/dashboard/dashboard-sale-leader';
import DashboardSaleMen from '@/components/dashboard/dashboard-sale-men';
import { cn } from '@/utils/cn';
import { useCallback, useState } from 'react';

const tabList = ['ceo', 'leader', 'salemen'];

export default function Dashboard() {
  const [tab, setTab] = useState('ceo');

  const handleTab = useCallback((current: string) => {
    setTab(current);
  }, []);

  return (
    <div className="w-full">
      <div className="flex items-center justify-end mb-5 w-full">
        <div className="flex items-center justify-center gap-2 [&>*]:px-4 [&>*]:py-2 [&>*]:cursor-pointer [&>*]:rounded-sm [&>*]:shadow-dashboard2">
          {tabList?.map((item) => {
            const isActive = item === tab;
            // eslint-disable-next-line jsx-a11y/no-static-element-interactions
            return <div key={item} onClick={() => handleTab(item)} className={cn('font-medium transition-all duration-300 capitalize', isActive ? 'bg-primary text-white' : 'bg-white text-primary hover:bg-primary hover:text-white ')}>{item}</div>;
          })}
        </div>
      </div>

      {tab === 'ceo' && <DashboardCEO />}
      {tab === 'leader' && <DashboardSaleLeader />}
      {tab === 'salemen' && <DashboardSaleMen />}
    </div>
  );
}
