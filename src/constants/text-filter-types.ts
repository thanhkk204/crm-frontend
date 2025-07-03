import { FieldMetadataType } from '@/generated/graphql';

export const TEXT_FILTER_TYPES = [
  FieldMetadataType.TEXT,
  FieldMetadataType.EMAILS,
  'EMAIL',
  FieldMetadataType.FULL_NAME,
  FieldMetadataType.LINKS,
  'LINK',
  FieldMetadataType.ADDRESS,
  FieldMetadataType.ARRAY,
  FieldMetadataType.RAW_JSON,
];
