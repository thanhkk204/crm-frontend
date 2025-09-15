import React from 'react';
import TitleWithDescription from '@/components/design/title-with-description';

type CustomerTableHeaderProps = {
  totalCount: number;
  customersCount?: number; // Fallback count from actual customers array
};

export const CustomerTableHeader: React.FC<CustomerTableHeaderProps> = ({
  totalCount,
  customersCount,
}) => {
  // Use totalCount from server, fallback to customersCount if totalCount is 0
  const displayCount = totalCount > 0 ? totalCount : customersCount || 0;

  // Debug logging
  console.warn('📊 CustomerTableHeader:', {
    totalCount,
    customersCount,
    displayCount,
  });

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
      <div className="flex items-center gap-2">
        <TitleWithDescription
          title={`Danh sách khách hàng (${displayCount})`}
          headingLevel="h3"
          classNameHeader="[&>h3]:text-base [&>h3]:mb-0"
          className="mb-0"
        />
      </div>
    </div>
  );
};
