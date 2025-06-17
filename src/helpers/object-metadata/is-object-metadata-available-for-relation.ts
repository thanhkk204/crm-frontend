import type { ObjectMetadataItem } from '@/types/graphql';
import { CoreObjectNameSingular } from '@/types/graphql';

export const isObjectMetadataAvailableForRelation = (
  objectMetadataItem: Pick<
    ObjectMetadataItem,
    'isSystem' | 'nameSingular' | 'isRemote'
  >,
) => {
  return (
    (!objectMetadataItem.isSystem
      || objectMetadataItem.nameSingular
      === CoreObjectNameSingular.WorkspaceMember)
    && !objectMetadataItem.isRemote
  );
};
