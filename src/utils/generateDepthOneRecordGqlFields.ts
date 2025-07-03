import type { ObjectMetadataItem } from '@/types/graphql';
import { isDefined } from './isDefined';

export type GenerateDepthOneRecordGqlFields = {
  objectMetadataItem: ObjectMetadataItem;
};

export const generateDepthOneRecordGqlFields = ({
  objectMetadataItem,
}: GenerateDepthOneRecordGqlFields) =>
  objectMetadataItem.fields.reduce<Record<string, true>>((acc, field) => {
    return {
      ...acc,
      ...(isDefined(field.settings?.joinColumnName)
        ? {
            [field.settings.joinColumnName]: true,
          }
        : {}),
      [field.name]: true,
    };
  }, {});
