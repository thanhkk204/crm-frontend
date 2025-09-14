import type { FieldMetadataItem, ObjectMetadataItem } from '@/types/graphql';
import { useMemo } from 'react';
import { RelationType } from '@/generated-metadata/graphql';
import { isObjectMetadataAvailableForRelation } from '@/helpers/object-metadata/is-object-metadata-available-for-relation';
import { useFilteredObjectMetadataItems } from './use-filtered-object-metadata-items';
import { useGetRelationMetadata } from './use-get-relation-metadata';

export const useRelationSettingsFormInitialValues = ({
  fieldMetadataItem,
  objectMetadataItem,
}: {
  fieldMetadataItem?: Pick<FieldMetadataItem, 'type' | 'relation'>;
  objectMetadataItem?: ObjectMetadataItem;
}) => {
  const { objectItems } = useFilteredObjectMetadataItems();

  const getRelationMetadata = useGetRelationMetadata();
  const {
    relationFieldMetadataItem,
    relationObjectMetadataItem: relationObjectMetadataItemFromFieldMetadata,
    relationType: relationTypeFromFieldMetadata,
  } = useMemo(
    () =>
      fieldMetadataItem ? getRelationMetadata({ fieldMetadataItem }) : null,
    [fieldMetadataItem, getRelationMetadata],
  ) ?? {};

  const initialRelationObjectMetadataItem = useMemo(
    () =>
      relationObjectMetadataItemFromFieldMetadata
      ?? objectMetadataItem
      ?? objectItems.filter(isObjectMetadataAvailableForRelation)[0] ?? {
        id: '',
        icon: 'IconUsers',
        labelSingular: '',
        labelPlural: '',
      }, // Thêm giá trị mặc định đầy đủ
    [
      objectMetadataItem,
      objectItems,
      relationObjectMetadataItemFromFieldMetadata,
    ],
  );

  const initialRelationType
    = relationTypeFromFieldMetadata ?? RelationType.ONE_TO_MANY;

  console.warn(
    'useRelationSettingsFormInitialValues - initialRelationObjectMetadataItem:',
    initialRelationObjectMetadataItem,
  ); // Log initial object
  console.warn(
    'useRelationSettingsFormInitialValues - initialRelationType:',
    initialRelationType,
  ); // Log initial type

  return {
    disableFieldEdition:
      relationFieldMetadataItem && !relationFieldMetadataItem.isCustom,
    disableRelationEdition: !!relationFieldMetadataItem,
    initialRelationFieldMetadataItem: relationFieldMetadataItem ?? {
      icon: initialRelationObjectMetadataItem?.icon || 'IconUsers', // Sử dụng || thay vì ?? để xử lý chuỗi rỗng
      label: '', // Luôn để trống khi khởi tạo mới
    },
    initialRelationObjectMetadataItem,
    initialRelationType,
  };
};
