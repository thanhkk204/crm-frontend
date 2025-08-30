import type {
  IndexMetadataItem,
  ObjectMetadataItem,
  ObjectMetadataItemsQueryList,
} from '@/types/graphql';

export const mapPaginatedObjectMetadataItemsToObjectMetadataItems = (
  objectItems: ObjectMetadataItemsQueryList = [],
) => {
  return objectItems?.map(
    ({
      node: { fieldsList, indexMetadataList, ...item },
    }): ObjectMetadataItem => {
      return {
        ...item,
        fields: fieldsList,
        labelIdentifierFieldMetadataId:
          item.labelIdentifierFieldMetadataId ?? '', // Ensure string
        indexMetadatas: indexMetadataList.map(
          index =>
            ({
              ...index,
              indexFieldMetadatas: [],
            }) satisfies IndexMetadataItem,
        ),
      };
    },
  );
};
