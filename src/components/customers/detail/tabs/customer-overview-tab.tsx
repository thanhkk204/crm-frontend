'use client';

import type { CustomerDisplayData } from '@/hooks/customers/use-customer-data';
import CompanyInfoSection from '../sections/company-info-section';
import ContactInfoSection from '../sections/contact-info-section';
import CustomerStatsSection from '../sections/customer-stats-section';
import PersonalInfoSection from '../sections/personal-info-section';

type CustomerOverviewTabProps = {
  customer: CustomerDisplayData;
};

export default function CustomerOverviewTab({
  customer,
}: CustomerOverviewTabProps) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-6">
        <ContactInfoSection customer={customer} />
        <CompanyInfoSection customer={customer} />
      </div>

      <CustomerStatsSection customer={customer} />

      <PersonalInfoSection customer={customer} />
    </div>
  );
}
