'use client';

import { useState } from 'react';
import AppointmentTab from '@/app/[locale]/(protected)/customers/care/components/AppointmentTab';
import GeneralTab from '@/app/[locale]/(protected)/customers/care/components/GeneralTab';
import { TabButton } from '@/components/button-tab/button-tab';
import LinkLanguage from '@/components/ui/link-language';
import { routerPath } from '@/configs/router-path';

// Tab type and constants
type TabType = 'general' | 'appointment';

const TABS = {
  GENERAL: 'general',
  APPOINTMENT: 'appointment',
} as const;

const CustomersCarePage = () => {
  const [tabActive, setTabActive] = useState<TabType>(TABS.GENERAL);

  const handleTabChange = (tab: TabType) => {
    setTabActive(tab);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex items-center gap-[10px]">
          <TabButton
            isActive={tabActive === TABS.GENERAL}
            onClick={() => handleTabChange(TABS.GENERAL)}
            label="Thông tin chung"
          />
          <TabButton
            isActive={tabActive === TABS.APPOINTMENT}
            onClick={() => handleTabChange(TABS.APPOINTMENT)}
            label="Lịch hẹn"
          />
        </div>
        <div>
          <LinkLanguage
            href={routerPath.home}
            className="text-primary font-bold"
          >
            {'Tổng quan<<<'}
          </LinkLanguage>
        </div>
      </div>

      {tabActive === TABS.GENERAL && <GeneralTab />}
      {tabActive === TABS.APPOINTMENT && <AppointmentTab />}
    </div>
  );
};

export default CustomersCarePage;
