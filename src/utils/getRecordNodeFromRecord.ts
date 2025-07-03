import type { RelationType } from '@/generated/graphql';
import type { ObjectMetadataItem } from '@/types/graphql';
import type { ObjectRecord } from '@/types/graphql/record/ObjectRecord';
import type { RecordGqlNode } from '@/types/graphql/record/RecordGqlNode';
import { FieldMetadataType } from '@/generated/graphql';

import { getNodeTypename, getObjectTypename } from '@/utils/get-node-type-name';
import { getRecordConnectionFromRecords } from '@/utils/get-record-connection-from-record';
import { getRefName } from '@/utils/get-ref-name';
import { isDefined } from '@/utils/isDefined';
import { pascalCase } from '@/utils/string/pascalCase';
import { isNull, isUndefined } from '@sniptt/guards';
import { isFieldRelation } from './fields/guards/is-field-relation';
import { isFieldRelationOneToMany } from './fields/guards/is-field-relation-one-to-many';

export const getRecordNodeFromRecord = <T extends ObjectRecord>({
  objectMetadataItems,
  objectMetadataItem,
  recordGqlFields,
  record,
  computeReferences = true,
  isRootLevel = true,
}: {
  objectMetadataItems: ObjectMetadataItem[];
  objectMetadataItem: Pick<
    ObjectMetadataItem,
    'fields' | 'namePlural' | 'nameSingular'
  >;
  recordGqlFields?: Record<string, any>;
  computeReferences?: boolean;
  isRootLevel?: boolean;
  record: T | null;
}) => {
  if (isNull(record)) {
    return null;
  }

  const nodeTypeName = getNodeTypename(objectMetadataItem.nameSingular);

  if (!isRootLevel && computeReferences) {
    return {
      __ref: getRefName(objectMetadataItem.nameSingular, record.id),
    } as unknown as RecordGqlNode; // Fix typing: we want a Reference in computeReferences mode
  }

  const nestedRecord = Object.fromEntries(
    Object.entries(record)
      .map(([fieldName, value]) => {
        if (isDefined(recordGqlFields) && !recordGqlFields[fieldName]) {
          return undefined;
        }

        const field = objectMetadataItem.fields.find(
          field => field.name === fieldName,
        );

        const fieldType = field?.type as FieldMetadataType;
        const relationType = field?.relation?.type as RelationType;
        const namePlural = field?.relation?.targetObjectMetadata.namePlural;
        const nameSingular = field?.relation?.targetObjectMetadata.nameSingular;

        if (isUndefined(field)) {
          return undefined;
        }

        if (
          isFieldRelation({ type: fieldType }) && isFieldRelationOneToMany(relationType)
        ) {
          const oneToManyObjectMetadataItem = objectMetadataItems.find(
            item =>
              item.namePlural
              === namePlural,
          );

          if (!oneToManyObjectMetadataItem) {
            return undefined;
          }

          return [
            fieldName,
            getRecordConnectionFromRecords({
              objectMetadataItems,
              objectMetadataItem: oneToManyObjectMetadataItem,
              records: value as ObjectRecord[],
              recordGqlFields:
                recordGqlFields?.[fieldName] === true
                || isUndefined(recordGqlFields?.[fieldName])
                  ? undefined
                  : recordGqlFields?.[fieldName],
              withPageInfo: false,
              isRootLevel: false,
              computeReferences,
            }),
          ];
        }

        switch (field.type) {
          case FieldMetadataType.RELATION: {
            if (
              isUndefined(
                nameSingular,
              )
            ) {
              return undefined;
            }

            if (isNull(value)) {
              return [fieldName, null];
            }

            if (isUndefined(value?.id)) {
              return undefined;
            }

            const typeName = getObjectTypename(
              nameSingular,
            );

            if (computeReferences) {
              return [
                fieldName,
                {
                  __ref: `${typeName}:${value.id}`,
                },
              ];
            }

            return [
              fieldName,
              {
                __typename: typeName,
                ...value,
              },
            ];
          }
          case FieldMetadataType.LINKS:
          case FieldMetadataType.ADDRESS:
          case FieldMetadataType.FULL_NAME:
          case FieldMetadataType.CURRENCY: {
            return [
              fieldName,
              {
                ...value,
                __typename: pascalCase(field.type),
              },
            ];
          }
          default: {
            return [fieldName, value];
          }
        }
      })
      .filter(isDefined),
  ) as T; // Todo fix typing once we have investigated apollo edges / nodes removal

  return { ...nestedRecord, __typename: nodeTypeName };
};
