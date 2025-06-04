import type { ObjectMetadataItem } from '@/types/graphql';
import type { ObjectRecord } from '@/types/graphql/record/ObjectRecord';
import { FieldMetadataType, RelationDefinitionType } from '@/generated/graphql';
import { isDefined } from '@/utils/isDefined';

/**
 * Sanitize a composite field by removing GraphQL metadata and invalid fields
 */
const sanitizeCompositeField = (fieldValue: any): any => {
  // If it's not an object, return as is
  if (!fieldValue || typeof fieldValue !== 'object') {
    return fieldValue;
  }

  // Return null for null values
  if (fieldValue === null) {
    return null;
  }

  // For arrays, sanitize each item
  if (Array.isArray(fieldValue)) {
    return fieldValue.map((item: any) => sanitizeCompositeField(item));
  }

  // For objects, create a new object without __typename and other invalid fields
  const result: Record<string, any> = {};

  for (const [key, value] of Object.entries(fieldValue)) {
    // Skip __typename and other metadata fields
    if (key === '__typename' || key === 'workspaceMemberId' || key === 'name') {
      continue;
    }

    // Recursively sanitize nested objects
    if (value && typeof value === 'object') {
      result[key] = sanitizeCompositeField(value);
    } else {
      result[key] = value;
    }
  }

  return result;
};

export const sanitizeRecordInput = ({
  objectMetadataItem,
  recordInput,
}: {
  objectMetadataItem: ObjectMetadataItem;
  recordInput: Partial<ObjectRecord>;
}) => {
  const filteredResultRecord = Object.fromEntries(
    Object.entries(recordInput)
      .map<[string, unknown] | undefined>(([fieldName, fieldValue]) => {
        // Skip __typename field - it's GraphQL metadata not meant for inputs
        if (fieldName === '__typename') {
          return undefined;
        }

        const fieldMetadataItem = objectMetadataItem.fields.find(
          field => field.name === fieldName,
        );

        if (!fieldMetadataItem) {
          return undefined;
        }

        if (!fieldMetadataItem.isNullable && fieldValue == null) {
          return undefined;
        }

        if (
          fieldMetadataItem.type === FieldMetadataType.RELATION
          && fieldMetadataItem.relationDefinition?.direction
          === RelationDefinitionType.MANY_TO_ONE
        ) {
          const relationIdFieldName = `${fieldMetadataItem.name}Id`;
          const relationIdFieldMetadataItem = objectMetadataItem.fields.find(
            field => field.name === relationIdFieldName,
          );

          const relationIdFieldValue = recordInput[relationIdFieldName];

          return relationIdFieldMetadataItem
            ? [relationIdFieldName, relationIdFieldValue ?? null]
            : undefined;
        }

        if (
          fieldMetadataItem.type === FieldMetadataType.RELATION
          && fieldMetadataItem.relationDefinition?.direction
          === RelationDefinitionType.ONE_TO_MANY
        ) {
          return undefined;
        }

        // Handle composite field types that may contain __typename
        if (fieldValue && typeof fieldValue === 'object') {
          // For composite fields like Links, Currency, Address, etc.
          const sanitizedFieldValue = sanitizeCompositeField(fieldValue);
          return [fieldName, sanitizedFieldValue];
        }

        // Todo: we should check that the fieldValue is a valid value
        // (e.g. a string for a string field, following the right composite structure for composite fields)
        return [fieldName, fieldValue];
      })
      .filter(isDefined),
  );
  return filteredResultRecord;
};
