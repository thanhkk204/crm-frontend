import type { SettingsDataModelFieldRelationFormValues } from '@/components/settings/fields/relation/settings-data-model-field-relation-form';
import type { FieldConfig } from '@/types/fields/fields-config';
import type { ObjectMetadataItem } from '@/types/graphql';
import type { ValidationErrors } from '@/utils/validations/validation';
import { useEffect } from 'react';
import SettingsDataModelFieldRelationSettingsFormCard from '@/components/settings/fields/relation/settings-data-model-field-relation-settings-form-card';
import { FieldMetadataType } from '@/generated/graphql';

type RelationFieldConfigProps = {
  config: FieldConfig;
  setConfig: (config: FieldConfig) => void;
  errors: ValidationErrors;
  objectMetadataItem?: ObjectMetadataItem;
};

export function RelationFieldConfig({
  config,
  setConfig,
  errors: _errors,
  objectMetadataItem,
}: RelationFieldConfigProps) {
  // Sử dụng useEffect để log config sau khi thực sự được cập nhật
  useEffect(() => {
    console.warn(
      'RelationFieldConfig - UPDATED config.relatedObject:',
      config.relatedObject,
    );
  }, [config.relatedObject]);

  const handleFormChange = (
    values: SettingsDataModelFieldRelationFormValues,
  ) => {
    console.warn('RelationFieldConfig - values from form:', values); // Log values from form

    // Kiểm tra và log chi tiết về objectMetadataId
    if (!values.relation.objectMetadataId) {
      console.error(
        'WARNING: objectMetadataId is empty or undefined!',
        values.relation,
      );
    }

    // Sử dụng String để đảm bảo luôn trả về một chuỗi, không bao giờ null/undefined
    const safeRelatedObject = String(values.relation.objectMetadataId || '');

    // Đảm bảo icon luôn là string không phải null
    const safeIcon = values.relation.field.icon || 'Database';

    // Tạo bản sao của config để chỉnh sửa
    const updatedConfig: FieldConfig = {
      ...config,
      relationType: values.relation.type as unknown as
      | 'has_many'
      | 'belongs_to_one',
      relatedObject: safeRelatedObject,
      icon: safeIcon,
      label: values.relation.field.label || '',
      // Loại bỏ thuộc tính 'type' không tồn tại trong FieldConfig
      name: config.name,
      description: config.description,
      syncLabelWithName: config.syncLabelWithName,
      isLabelSyncedWithName: config.isLabelSyncedWithName,
      isCustom: config.isCustom,
      isActive: config.isActive,
      isNullable: config.isNullable,
      settings: config.settings,
      defaultValue: config.defaultValue,
      options: config.options,
      required: config.required,
    };

    setConfig(updatedConfig);
  };

  return (
    <div className="space-y-6">
      <SettingsDataModelFieldRelationSettingsFormCard
        fieldMetadataItem={{
          type: FieldMetadataType.RELATION,
          icon: config.icon,
          label: config.label,
        }}
        objectMetadataItem={objectMetadataItem}
        onFormChange={handleFormChange}
      />
    </div>
  );
}
