'use client';

import { PropertyBox } from './PropertyBox';

type PropertyBoxSkeletonLoaderProps = {
  numberOfItems?: number;
};

const SkeletonItem = () => (
  <div className="space-y-2">
    <div className="h-4 bg-gray-200 rounded animate-pulse w-1/3"></div>
    <div className="h-6 bg-gray-100 rounded animate-pulse w-full"></div>
  </div>
);

export const PropertyBoxSkeletonLoader = ({
  numberOfItems = 6,
}: PropertyBoxSkeletonLoaderProps) => (
  <PropertyBox>
    {Array.from({ length: numberOfItems }, (_, index) => (
      <SkeletonItem key={index} />
    ))}
  </PropertyBox>
);
