import type { IndexFieldMetadataItem } from './index-field-metadata-item';
import type { Index as GeneratedIndex } from '@/generated-metadata/graphql';

export type IndexMetadataItem = Omit<
  GeneratedIndex,
  '__typename' | 'indexFieldMetadatas' | 'objectMetadata'
> & {
  __typename?: string;
  indexFieldMetadatas: IndexFieldMetadataItem[];
};
