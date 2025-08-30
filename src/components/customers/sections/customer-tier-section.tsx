'use client';
import { CustomerTierCard } from '@/components/customers/customer-tier-card';
import TitleWithDescription from '@/components/design/title-with-description';
import { Button } from '@/components/shadcn-ui/button';

type CustomerTierData = {
  title: string;
  count: number;
  growth: number;
  type: 'diamond' | 'gold' | 'silver' | 'bronze' | 'new' | 'return';
  tierName?: string; // Original tier name for filtering
};

type CustomerTierSectionProps = {
  tierData: CustomerTierData[];
  onOpenTierModal: () => void;
  activeTier?: string; // Currently active tier filter
  onTierClick?: (tierName: string) => void; // Callback when tier is clicked
};

export const CustomerTierSection = ({
  tierData,
  onOpenTierModal,
  activeTier,
  onTierClick,
}: CustomerTierSectionProps) => {
  // Determine grid columns based on number of items
  const getGridCols = (itemCount: number) => {
    if (itemCount === 0) {
      return 'grid-cols-1';
    }
    if (itemCount === 1) {
      return 'grid-cols-1 sm:grid-cols-1';
    }
    if (itemCount === 2) {
      return 'grid-cols-1 sm:grid-cols-2';
    }
    if (itemCount === 3) {
      return 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3';
    }
    if (itemCount === 4) {
      return 'grid-cols-1 sm:grid-cols-2 md:grid-cols-4';
    }
    if (itemCount === 5) {
      return 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5';
    }
    if (itemCount === 6) {
      return 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6';
    }
    // For more than 6 items, use 3 columns on larger screens
    return 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3';
  };

  const gridColsClass = getGridCols(tierData.length);

  return (
    <>
      <TitleWithDescription
        classNameHeader="[&>h3]:text-xl [&>h3]:font-medium"
        headingLevel="h3"
        title="Phân loại khách hàng"
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-5"
      >
        <div className="flex items-center gap-3 flex-wrap">
          <Button
            variant="outline"
            className="text-blue-600 border-blue-500 hover:bg-blue-50 transition-all duration-200 rounded-md h-10 px-4 text-sm shrink-0"
          >
            Tất cả (
            {tierData.reduce((sum, tier) => sum + tier.count, 0)}
            )
          </Button>

          <Button
            variant="outline"
            className="text-gray-600 border-gray-300 hover:bg-gray-50 transition-all duration-200 rounded-md h-10 px-4 text-sm shrink-0"
            onClick={onOpenTierModal}
          >
            Định nghĩa phân hạng
          </Button>
        </div>
      </TitleWithDescription>

      <div className={`grid ${gridColsClass} gap-4 min-w-0`}>
        {tierData.map((tier, index) => {
          const keyTier = `tier-${index}`;
          const isActive = activeTier === tier.tierName;

          return (
            <CustomerTierCard
              key={keyTier}
              {...tier}
              className="animate-slide-in-up"
              isActive={isActive}
              onClick={() => onTierClick?.(tier.tierName || tier.title)}
            />
          );
        })}
      </div>
    </>
  );
};
