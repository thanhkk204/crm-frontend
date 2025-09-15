import type { Index as GeneratedIndex } from '@/generated-metadata/graphql';
import type { IndexFieldMetadataItem } from './index-field-metadata-item';

export type IndexMetadataItem = Omit<
  GeneratedIndex,
  '__typename' | 'indexFieldMetadatas' | 'objectMetadata'
> & {
  __typename?: string;
  indexFieldMetadatas: IndexFieldMetadataItem[];
};
