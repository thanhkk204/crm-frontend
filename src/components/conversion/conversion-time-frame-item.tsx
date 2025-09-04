import type { FC } from 'react';
import { Progress } from '../shadcn-ui/progress';
import { Skeleton } from '../shadcn-ui/skeleton';

type ConversionTimeFrameItemProps = {
  label?: string;
  value?: number;
  isSkeleton?: boolean;
};

const ConversionTimeFrameItem: FC<ConversionTimeFrameItemProps> = ({ label, value, isSkeleton }) => {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        {!isSkeleton && (
          <>
            <span className="text-sm text-gray-600">
              {label}
            </span>
            <span className="text-sm font-medium">
              {value}
              %
            </span>
          </>
        )}

        {isSkeleton && (
          <>
            <Skeleton className="w-2/6 h-4" />
            <Skeleton className="w-9 h-4" />
          </>
        )}

      </div>
      <Progress value={!isSkeleton ? value : 0} className="h-2" />
    </div>
  );
};

export default ConversionTimeFrameItem;
