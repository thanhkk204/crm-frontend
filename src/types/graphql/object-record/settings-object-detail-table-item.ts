import type { FieldMetadataItem, ObjectMetadataItem } from '../object-metadata';
import type { FieldIdentifierType } from './field-identifier-type';

export type SettingsObjectDetailTableItem = {
  fieldMetadataItem: FieldMetadataItem;
  objectMetadataItem: ObjectMetadataItem;
  fieldType: string | boolean;
  label: string;
  dataType: string;
  identifierType?: FieldIdentifierType;
};
