import type { ObjectMetadataItem } from '@/types/graphql';
import { usePreviewRecord } from './use-preview-record';

type UseRelationFieldPreviewParams = {
  relationObjectMetadataItem: Pick<
    ObjectMetadataItem,
    | 'fields'
    | 'labelIdentifierFieldMetadataId'
    | 'labelSingular'
    | 'nameSingular'
  >;
  skip?: boolean;
};

export const useRelationFieldPreviewValue = ({
  relationObjectMetadataItem,
  skip,
}: UseRelationFieldPreviewParams) =>
  usePreviewRecord({
    objectMetadataItem: relationObjectMetadataItem,
    skip,
  });
