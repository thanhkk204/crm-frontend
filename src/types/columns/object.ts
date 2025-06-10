import type { ObjectMetadataItem } from '../graphql';

export type IColumnTableObjectFields = {
  activateMetadataField?: (fieldMetadataId: string, objectMetadataId: string) => any;
  deactivateMetadataField?: (fieldMetadataId: string, objectMetadataId: string) => any;
  currentMetadata?: ObjectMetadataItem;
};
