'use client';
import { CustomerTierCard } from '@/components/customers/customer-tier-card';
import TitleWithDescription from '@/components/design/title-with-description';
import { Badge } from '@/components/shadcn-ui/badge';
import { Button } from '@/components/shadcn-ui/button';
import { IconInfoCircle } from '@tabler/icons-react';

type CustomerTierData = {
  title: string;
  count: number;
  growth: number;
  type: 'diamond' | 'gold' | 'silver' | 'bronze' | 'new' | 'return';
};

type CustomerTierSectionProps = {
  tierData: CustomerTierData[];
  onOpenTierModal: () => void;
};

export const CustomerTierSection = ({ tierData, onOpenTierModal }: CustomerTierSectionProps) => {
  return (
    <>
      <TitleWithDescription
        classNameHeader="[&>h3]:text-xl [&>h3]:font-medium"
        headingLevel="h3"
        title="Phân loại khách hàng"
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-5"
      >
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          <Button
            variant="outline"
            className="text-blue-600 border-blue-200 hover:bg-blue-50 transition-all duration-200 rounded-full h-9 sm:h-10 px-3 sm:px-4 text-sm shrink-0"
          >
            Tất cả
            <Badge variant="secondary" className="ml-2 bg-blue-100 text-blue-700 text-[12px] sm:text-xs rounded-full shrink-0">
              {tierData.reduce((sum, tier) => sum + tier.count, 0)}
            </Badge>
          </Button>

          <Button
            variant="outline"
            className="text-orange-600 border-orange-200 hover:bg-orange-50 transition-all duration-200 rounded-full h-9 sm:h-10 px-3 sm:px-4 text-sm shrink-0"
            onClick={onOpenTierModal}
          >
            <IconInfoCircle className="w-4 h-4 mr-2" />
            Định nghĩa phân hạng
          </Button>
        </div>
      </TitleWithDescription>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3  gap-4 min-w-0">
        {tierData.map((tier, index) => {
          const keyTier = `tier-${index}`;
          return (
            <CustomerTierCard
              key={keyTier}
              {...tier}
              className="animate-slide-in-up"
            />
          );
        })}
      </div>
    </>
  );
};
