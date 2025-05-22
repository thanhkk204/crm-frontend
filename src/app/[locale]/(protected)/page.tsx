/* eslint-disable jsx-a11y/click-events-have-key-events */
'use client';
import OverviewCEOCustomer from '@/components/dashboard/ceo/overview-ceo-customer';
import DashboardSaleLeader from '@/components/dashboard/dashboard-sale-leader';
import OverviewSalemen from '@/components/dashboard/salemen/overview-sale-men';
import OverviewSalemenCare from '@/components/dashboard/salemen/overview-sale-men-care';
import OverviewSalemenEmployee from '@/components/dashboard/salemen/overview-sale-men-employee';
import OverviewSalemenPersonal from '@/components/dashboard/salemen/overview-sale-men-personal';
import { useAuth } from '@/providers/auth-provider';
import { cn } from '@/utils/cn';
import { useCallback, useEffect, useMemo, useState } from 'react';

const tabList = ['ceo', 'leader', 'salemen'];

const tabListSaleMem = {
  salemenCare: OverviewSalemenCare,
  salemenEmployee: OverviewSalemenEmployee,
  salemenPersonal: OverviewSalemenPersonal,
};

export default function Dashboard() {
  const [tab, setTab] = useState('salemen');
  const [page, setPage] = useState<string>('');
  const { user, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading && !user) {
      // Handle case when user is not authenticated
      console.warn('User not authenticated');
    }
  }, [user, isLoading]);

  const handleSetPage = useCallback((page: string) => {
    setPage(page);
  }, []);

  const currentPage = useMemo(() => {
    const Component = (tabListSaleMem as any)?.[page];
    if (!Component) {
      return;
    }
    return <Component handleSetPage={handleSetPage} />;
  }, [page, handleSetPage]);

  const handleTab = useCallback((current: string) => {
    setTab(current);
    handleSetPage('');
  }, [handleSetPage]);

  if (isLoading) {
    return <div>Loading...</div>;
  }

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

      {tab === 'ceo' && !page && <OverviewCEOCustomer />}
      {tab === 'leader' && !page && <DashboardSaleLeader />}
      {tab === 'salemen' && !page && <OverviewSalemen handleSetPage={handleSetPage} />}

      {currentPage}
    </div>
  );
}
