import type { IApplyOneRecordFilter } from '@/types/fields/apply-record-filter';
import type {
  FieldMetadataItem,
  ObjectMetadataItem,
  OrderBy,
  RecordGqlOperationOrderBy,
} from '@/types/graphql';
import { hasObjectMetadataItemPositionField } from '@/utils/compute-optimistic-create-record-base-record-input';
import { getOrderByForFieldMetadataType } from '@/utils/fields/get-order-by-for-field-metadata-type';
import { isDefined } from '@/utils/isDefined';
import { isUndefinedOrNull } from '@/utils/isUndefinedOrNull';
import { mapArrayToObject } from '@/utils/map-array-to-object';

export const turnSortsIntoOrderBy = (
  objectMetadataItem: ObjectMetadataItem,
  sorts: IApplyOneRecordFilter[],
): RecordGqlOperationOrderBy => {
  const fields: Pick<FieldMetadataItem, 'id' | 'name' | 'type'>[]
    = objectMetadataItem?.fields ?? [];

  const fieldsById = mapArrayToObject(fields, ({ id }) => id);

  const sortsOrderBy = sorts
    .map((sort) => {
      const correspondingField = fieldsById[sort?.field?.id];

      if (isUndefinedOrNull(correspondingField)) {
        return undefined;
      }

      const direction: OrderBy
        = sort.direction === 'asc' ? 'AscNullsFirst' : 'DescNullsLast';

      return getOrderByForFieldMetadataType(correspondingField, direction);
    })
    .filter(isDefined);

  if (
    !objectMetadataItem.isRemote
    && hasObjectMetadataItemPositionField(objectMetadataItem)
  ) {
    const positionOrderBy = [
      {
        position: 'AscNullsFirst',
      },
    ] satisfies RecordGqlOperationOrderBy;

    return [...sortsOrderBy, ...positionOrderBy].flat();
  }

  return sortsOrderBy.flat();
};
