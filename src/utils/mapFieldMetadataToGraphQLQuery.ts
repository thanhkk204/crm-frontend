import type { RelationType } from '@/generated-metadata/graphql';

import type { FieldMetadataItem, ObjectMetadataItem } from '@/types/graphql';
import type { RecordGqlFields } from '@/types/graphql/record/RecordGqlFields';
import { isNonCompositeField } from '@/utils/isNonCompositeField';
import { mapObjectMetadataToGraphQLQuery } from '@/utils/mapObjectMetadataToGraphQLQuery';
import { isUndefined } from '@sniptt/guards';
import { isFieldActor } from './fields/guards/is-field-actor';
import { isFieldAddress } from './fields/guards/is-field-address';
import { isFieldCurrency } from './fields/guards/is-field-currency';
import { isFieldEmails } from './fields/guards/is-field-emails';
import { isFieldFullName } from './fields/guards/is-field-fullname';
import { isFieldLinks } from './fields/guards/is-field-links';
import { isFieldPhones } from './fields/guards/is-field-phones';
import { isFieldRelation } from './fields/guards/is-field-relation';
import { isFieldRelationManyToOne } from './fields/guards/is-field-relation-many-to-one';
import { isFieldRelationOneToMany } from './fields/guards/is-field-relation-one-to-many';
import { isFieldRichTextV2 } from './fields/guards/is-field-rich-text-v2';

type MapFieldMetadataToGraphQLQueryArgs = {
  objectMetadataItems: ObjectMetadataItem[];
  field: Pick<
    FieldMetadataItem,
    'name' | 'type' | 'relation' | 'settings'
  >;
  relationRecordGqlFields?: RecordGqlFields;
  computeReferences?: boolean;
};
// TODO: change ObjectMetadataItems mock before refactoring with relationDefinition computed field
export const mapFieldMetadataToGraphQLQuery = ({
  objectMetadataItems,
  field,
  relationRecordGqlFields,
  computeReferences = false,
}: MapFieldMetadataToGraphQLQueryArgs): string => {
  const fieldType = field.type;
  const relationType = field?.relation?.type as keyof typeof RelationType;

  const fieldIsNonCompositeField = isNonCompositeField(fieldType);

  if (fieldIsNonCompositeField) {
    return field.name;
  }

  if (
    isFieldRelation({ type: fieldType })
    && isFieldRelationManyToOne(relationType)
  ) {
    const relationMetadataItem = objectMetadataItems.find(
      objectMetadataItem =>
        objectMetadataItem.id
        === field.relation?.targetObjectMetadata.id,
    );

    if (isUndefined(relationMetadataItem)) {
      return '';
    }

    return `${field.name}
${mapObjectMetadataToGraphQLQuery({
  objectMetadataItems,
  objectMetadataItem: relationMetadataItem,
  recordGqlFields: relationRecordGqlFields,
  computeReferences,
  isRootLevel: false,
})}`;
  }

  if (
    isFieldRelation({ type: fieldType })
    && isFieldRelationOneToMany(relationType)
  ) {
    const relationMetadataItem = objectMetadataItems.find(
      objectMetadataItem =>
        objectMetadataItem.id
        === field.relation?.targetObjectMetadata.id,
    );

    if (isUndefined(relationMetadataItem)) {
      return '';
    }

    return `${field.name}
{
  edges {
    node ${mapObjectMetadataToGraphQLQuery({
      objectMetadataItems,
      objectMetadataItem: relationMetadataItem,
      recordGqlFields: relationRecordGqlFields,
      computeReferences,
      isRootLevel: false,
    })}
  }
}`;
  }

  if (isFieldLinks({ type: fieldType })) {
    return `${field.name}
{
  primaryLinkUrl
  primaryLinkLabel
  secondaryLinks
}`;
  }

  if (isFieldCurrency({ type: fieldType })) {
    return `${field.name}
{
  amountMicros
  currencyCode
}
    `;
  }

  if (isFieldFullName({ type: fieldType })) {
    return `${field.name}
{
  firstName
  lastName
}`;
  }

  if (isFieldAddress({ type: fieldType })) {
    return `${field.name}
{
  addressStreet1
  addressStreet2
  addressCity
  addressState
  addressCountry
  addressPostcode
  addressLat
  addressLng
}`;
  }

  if (isFieldActor({ type: fieldType })) {
    return `${field.name}
{
    source
    workspaceMemberId
    name
    context
}`;
  }

  if (isFieldEmails({ type: fieldType })) {
    return `${field.name}
{
  primaryEmail
  additionalEmails
}`;
  }

  if (isFieldPhones({ type: fieldType })) {
    return `${field.name}
    {
      primaryPhoneNumber
      primaryPhoneCountryCode
      primaryPhoneCallingCode
      additionalPhones
    }`;
  }

  if (isFieldRichTextV2({ type: fieldType })) {
    return `${field.name}
{
  blocknote
  markdown
}`;
  }

  return '';
};
