import type {
  Field,
  Object as MetadataObject,
  RelationDefinition,
  RelationDefinitionType,
} from '@/generated-metadata/graphql';
import type { ViewField } from '@/generated/graphql';

export type FieldMetadataItemOption = {
  color?: any;
  id: string;
  label: string;
  position: number;
  value: string;
};

export type FieldMetadataItem = Omit<
  Field,
  '__typename' | 'defaultValue' | 'options' | 'relationDefinition'
> & {
  __typename?: string;
  defaultValue?: any;
  options?: FieldMetadataItemOption[] | null;
  relationDefinition?: {
    relationId: RelationDefinition['relationId'];
    direction: RelationDefinitionType;
    sourceFieldMetadata: Pick<Field, 'id' | 'name'>;
    sourceObjectMetadata: Pick<
      MetadataObject,
      'id' | 'nameSingular' | 'namePlural'
    >;
    targetFieldMetadata: Pick<Field, 'id' | 'name'>;
    targetObjectMetadata: Pick<
      MetadataObject,
      'id' | 'nameSingular' | 'namePlural'
    >;
  } | null;
  settings?: any;
  isLabelSyncedWithName?: boolean | null;
};

export type FieldMetadataItemView = {
  viewFieldId?: string;
  isLabelIdentifier?: boolean;
} & Pick<ViewField, 'viewId' | 'isVisible' | 'position' | 'size'> & FieldMetadataItem;
