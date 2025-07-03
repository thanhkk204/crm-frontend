import type { ObjectMetadataItem } from '@/types/graphql';

export type GenerateDepthOneRecordGqlFields = {
  objectMetadataItem: ObjectMetadataItem;
};

export const generateDepthOneRecordGqlFields = ({
  objectMetadataItem,
}: GenerateDepthOneRecordGqlFields) =>
  objectMetadataItem.fields.reduce<Record<string, true>>((acc, field) => {
    const joinColumnName = field?.settings?.joinColumnName;
    return {
      ...acc,
      ...(joinColumnName
        ? {
            [joinColumnName]: true,
          }
        : {}),
      [field.name]: true,
    };
  }, {});
