import type { FC } from 'react';
import { Progress } from '../shadcn-ui/progress';
import { Skeleton } from '../shadcn-ui/skeleton';

type ConversionSourceItemProps = {
  source?: string;
  conversionRate?: number;
  leadRate?: number;
  totalLeads?: number;
  isSkeleton?: boolean;
};

const ConversionSourceItem: FC<ConversionSourceItemProps> = ({ source, conversionRate, leadRate, totalLeads, isSkeleton }) => {
  return (
    <div className="space-y-2">
      <Skeleton />
      <div className="flex items-center justify-between">
        {!isSkeleton && (
          <>
            <span className="text-sm text-gray-600">
              {source}
            </span>

            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">
                {conversionRate}
                %
              </span>
              <span className="text-xs text-green-500">
                {leadRate}
                %
              </span>
            </div>
          </>
        )}

        {isSkeleton && (
          <>
            <Skeleton className="h-3 w-1/3" />
            <Skeleton className="h-3 w-9" />
          </>
        )}

      </div>
      <div className="flex items-center gap-2">
        <Progress
          value={!isSkeleton ? conversionRate : 0}
          className="h-2 flex-1"
        />
        <span className="text-xs text-gray-500 truncate">
          {!isSkeleton ? totalLeads : 0}
          {' '}
          leads
        </span>
      </div>
    </div>
  );
};

export default ConversionSourceItem;
