import type { FC, PropsWithChildren } from 'react';
import { Skeleton } from '../shadcn-ui/skeleton';

type ConversionRecommendationItemProps = {
  isSkeleton?: boolean;
} & PropsWithChildren;

const ConversionRecommendationItem: FC<ConversionRecommendationItemProps> = ({ children, isSkeleton }) => {
  return (
    <div
      className="flex items-start gap-3 p-3 rounded-lg border"
    >
      {!isSkeleton && <p className="text-sm text-gray-600">{children}</p>}
      {isSkeleton && <Skeleton className="h-5 w-full" />}
    </div>
  );
};

export default ConversionRecommendationItem;
