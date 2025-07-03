import type { View } from '@/generated/graphql';
import type { ObjectMetadataItem } from '@/types/graphql';
import { isDefined } from '@/utils/isDefined';

type ReturnType = {
  namePlural: string;
  view: Pick<View, 'id' | 'name' | 'objectMetadataId'>;
};

export const getObjectMetadataNamePluralFromViewId = (
  view: Pick<View, 'id' | 'name' | 'objectMetadataId'>,
  objectMetadataItems: ObjectMetadataItem[],
): ReturnType => {
  const objectMetadataItem = objectMetadataItems.find(
    objectMetadataItem => objectMetadataItem.id === view.objectMetadataId,
  );

  if (!isDefined(objectMetadataItem)) {
    throw new Error(
      `Object metadata item not found for id ${view.objectMetadataId}`,
    );
  }

  const { namePlural } = objectMetadataItem;

  return {
    namePlural,
    view,
  };
};
