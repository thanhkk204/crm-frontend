import type { ObjectMetadataItem, ObjectMetadataItemsQueryList } from '@/types/graphql';

export const mapPaginatedObjectMetadataItemsToObjectMetadataItems = (objectItems: ObjectMetadataItemsQueryList = []) => {
  return objectItems?.map(({ node: { fieldsList, indexMetadatas, ...item } }): ObjectMetadataItem => {
    return {
      ...item,
      fields: fieldsList,
      labelIdentifierFieldMetadataId: item.labelIdentifierFieldMetadataId ?? '', // Ensure string
      indexMetadatas: (indexMetadatas?.edges ?? [])?.map(({ node: { indexFieldMetadatas, ...itemMetadata } }) => {
        return {
          ...itemMetadata,
          indexFieldMetadatas: (indexFieldMetadatas?.edges ?? [])?.map(({ node }) => {
            return { ...node };
          }),
        };
      }),
    };
  });
};
