import type { Object as GeneratedObject } from '@/generated-metadata/graphql';
import type { FieldMetadataItem } from './field-metadata-item';
import type { IndexMetadataItem } from './index-metadata-item';

export type ObjectMetadataItem = Omit<
  GeneratedObject,
  | '__typename'
  | 'fields'
  | 'dataSourceId'
  | 'indexMetadatas'
  | 'labelIdentifierFieldMetadataId'
  | 'fieldsList'
> & {
  __typename?: string;
  fields: FieldMetadataItem[];
  labelIdentifierFieldMetadataId: string;
  indexMetadatas: IndexMetadataItem[];
};
