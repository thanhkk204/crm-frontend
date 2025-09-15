import type { FieldMetadataType } from '@/generated/graphql';

export type IDefaultFieldItem = {
  settings?: any;
  defaultValue?: any;
  options?: any[];
};

export type IKeyField
  = | FieldMetadataType.ADDRESS
    | FieldMetadataType.BOOLEAN
    | FieldMetadataType.TEXT
    | FieldMetadataType.NUMBER
    | FieldMetadataType.DATE_TIME
    | FieldMetadataType.DATE
    | FieldMetadataType.SELECT
    | FieldMetadataType.MULTI_SELECT
    | FieldMetadataType.CURRENCY
    | FieldMetadataType.PHONES
    | FieldMetadataType.RELATION;

export type IDefaultFields = Record<IKeyField, IDefaultFieldItem>;
