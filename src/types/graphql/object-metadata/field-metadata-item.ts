import type { Field } from '@/generated-metadata/graphql';
import type { RelationType, ViewField } from '@/generated/graphql';
import type { ObjectMetadataItem } from '@/types/graphql/object-metadata/object-metadata';
import type { FieldDateMetadataSettings } from '@/types/record-fields/FieldMetadata';

export type FieldMetadataItemOption = {
  color?: any;
  id: string;
  label: string;
  position: number;
  value: string;
};

export type FieldMetadataItemRelation = {
  type: RelationType;
  sourceFieldMetadata: Pick<Field, 'id' | 'name'>;
  targetFieldMetadata: Pick<Field, 'id' | 'name'>;
  sourceObjectMetadata: Pick<
    ObjectMetadataItem,
    'id' | 'nameSingular' | 'namePlural'
  >;
  targetObjectMetadata: Pick<
    ObjectMetadataItem,
    'id' | 'nameSingular' | 'namePlural'
  >;
};

export type FieldMetadataItem = Omit<
  Field,
  '__typename' | 'defaultValue' | 'options' | 'relation'
> & {
  __typename?: string;
  defaultValue?: any;
  options?: FieldMetadataItemOption[] | null;
  relation?: FieldMetadataItemRelation | null;
  settings?: FieldDateMetadataSettings;
  isLabelSyncedWithName?: boolean | null;
  isLabelIdentifier?: boolean;
};

export type FieldMetadataItemView = {
  viewFieldId?: string;
  isLabelIdentifier?: boolean;
} & Pick<ViewField, 'viewId' | 'isVisible' | 'position' | 'size'> & FieldMetadataItem;
