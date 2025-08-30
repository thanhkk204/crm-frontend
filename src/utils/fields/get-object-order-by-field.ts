import type {
  ObjectMetadataItem,
  OrderBy,
  RecordGqlOperationOrderBy,
} from '@/types/graphql';
import { getLabelIdentifierFieldMetadataItem } from '@/helpers/object-metadata/get-label-identifier-field-metadata-item';
import { isDefined } from '../isDefined';
import { getOrderByForFieldMetadataType } from './get-order-by-for-field-metadata-type';

export const getOrderByFieldForObjectMetadataItem = (
  objectMetadataItem: ObjectMetadataItem,
  orderBy?: OrderBy | null,
): RecordGqlOperationOrderBy => {
  const labelIdentifierFieldMetadata
    = getLabelIdentifierFieldMetadataItem(objectMetadataItem);

  if (isDefined(labelIdentifierFieldMetadata)) {
    return getOrderByForFieldMetadataType(
      labelIdentifierFieldMetadata,
      orderBy,
    );
  } else {
    return [
      {
        createdAt: orderBy ?? 'DescNullsLast',
      },
    ];
  }
};
