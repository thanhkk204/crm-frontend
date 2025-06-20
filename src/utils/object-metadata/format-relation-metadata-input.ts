import type {
  CreateRelationInput,
  Field,
  RelationDefinitionType,
  RelationMetadataType,
} from '@/generated-metadata/graphql';
import type { RelationType } from '@/generated/graphql';
import { BackendRelationMetadataType, mapFrontendToBackendRelationType } from '@/constants/relation-metadata-types';
import { formatFieldMetadataItemInput } from '../format-field-metadata-item-input';

export type FormatRelationMetadataInputParams = {
  relationType: RelationType;
  field: Pick<Field, 'label' | 'icon' | 'description' | 'name'>;
  objectMetadataId: string;
  connect: {
    field: Pick<Field, 'label' | 'icon' | 'name'>;
    objectMetadataId: string;
  };
};

export const formatRelationMetadataInput = (
  input: FormatRelationMetadataInputParams,
): CreateRelationInput => {
  console.warn('inputtttt', input);
  console.warn('Input đầy đủ cho formatRelationMetadataInput:', JSON.stringify(input, null, 2));
  // /!\ MANY_TO_ONE does not exist on backend.
  // => Transform into ONE_TO_MANY and invert "from" and "to" data.

  // Đầu tiên chuyển đổi relationType từ frontend sang backend nếu cần
  let backendRelationType: RelationDefinitionType;

  // Nếu relationType đã là enum backend, sử dụng trực tiếp
  if (Object.values(BackendRelationMetadataType).includes(input.relationType as any)) {
    backendRelationType = input.relationType as unknown as RelationDefinitionType;
  } else {
    // Nếu là giá trị frontend (has_many, belongs_to_one), chuyển đổi sang backend
    backendRelationType = mapFrontendToBackendRelationType(input.relationType) as unknown as RelationDefinitionType;
  }

  const isManyToOne = backendRelationType === 'MANY_TO_ONE';
  const relationType = isManyToOne
    ? ('ONE_TO_MANY' as RelationDefinitionType)
    : backendRelationType;

  const { field: fromField, objectMetadataId: fromObjectMetadataId }
    = isManyToOne ? input.connect : input;
  const { field: toField, objectMetadataId: toObjectMetadataId } = isManyToOne
    ? input
    : input.connect;

  console.warn('toObjectMetadataId trước khi return:', toObjectMetadataId);
  console.warn('fromObjectMetadataId trước khi return:', fromObjectMetadataId);

  const {
    description: fromDescription,
    icon: fromIcon,
    label: fromLabel = '',
    name: fromName = '',
  } = formatFieldMetadataItemInput(fromField);

  const {
    description: toDescription,
    icon: toIcon,
    label: toLabel = '',
    name: toName = '',
  } = formatFieldMetadataItemInput(toField);

  return {
    fromDescription,
    fromIcon,
    fromLabel,
    fromName,
    fromObjectMetadataId,
    relationType: relationType as unknown as RelationMetadataType,
    toDescription,
    toIcon,
    toLabel,
    toName,
    toObjectMetadataId,
  };
};
