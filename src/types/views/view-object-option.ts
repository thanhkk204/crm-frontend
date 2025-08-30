import type { FieldMetadataItemView } from '../graphql';

export type ViewObjectOption = {
  visibleFields: FieldMetadataItemView[];
  hiddenFields: FieldMetadataItemView[];
};
