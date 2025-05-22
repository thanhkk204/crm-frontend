'use client';
import type { ObjectMetadataItem } from '@/types/graphql';
import { createState } from '@/utils/state/create-state';

export const objectMetadataItemsState = createState<ObjectMetadataItem[]>({
  key: 'objectMetadataItemsState',
  defaultValue: [],
});
