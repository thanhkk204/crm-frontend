import type {
  Object as GeneratedObject,
  ObjectMetadataItemsQuery,
} from '@/generated-metadata/graphql';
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
  | 'indexMetadataList'
> & {
  __typename?: string;
  fields: FieldMetadataItem[];
  labelIdentifierFieldMetadataId: string;
  indexMetadatas: IndexMetadataItem[];
};

export type ObjectMetadataItemsQueryList
  = ObjectMetadataItemsQuery['objects']['edges'];
