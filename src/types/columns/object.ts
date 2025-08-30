import type { ObjectMetadataItem } from '@/types/graphql';

export type IColumnTableObjectFields = {
  activateMetadataField?: (
    fieldMetadataId: string,
    objectMetadataId: string,
  ) => void;
  deactivateMetadataField?: (
    fieldMetadataId: string,
    objectMetadataId: string,
  ) => void;
  deleteMetadataField?: (fieldMetadata: any) => void;
  currentMetadata?: ObjectMetadataItem;
};
