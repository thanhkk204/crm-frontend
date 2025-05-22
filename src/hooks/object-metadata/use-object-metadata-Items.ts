'use client';
import { objectMetadataItemsState } from '@/configs/states/object-metadata/object-metadata-items-state';
import { useRecoilValue } from 'recoil';

export const useObjectMetadataItems = () => {
  const objectMetadataItems = useRecoilValue(objectMetadataItemsState);

  return {
    objectMetadataItems,
  };
};
