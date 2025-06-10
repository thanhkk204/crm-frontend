import type { ObjectMetadataItem } from '../object-metadata';

export type SettingsObjectTableItem = {
  objectMetadataItem: ObjectMetadataItem;
  totalObjectCount: number;
  fieldsCount: number;
  objectTypeLabel: string;
  labelPlural: string;
};
