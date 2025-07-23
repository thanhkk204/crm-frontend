import type { ObjectMetadataItem } from '@/types/graphql';

export const isAggregationEnabled = (objectMetadataItem: ObjectMetadataItem) =>
  !objectMetadataItem.isRemote;
