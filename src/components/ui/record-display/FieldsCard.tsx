/* eslint-disable react-hooks-extra/no-direct-set-state-in-use-effect */
'use client';

import type { ObjectMetadataItem } from '@/types/graphql';
import type { RecordGqlNode } from '@/types/graphql/record/RecordGqlNode';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/shadcn-ui/button';
import { PropertyBox } from '@/components/ui/property-box/PropertyBox';
import { PropertyBoxSkeletonLoader } from '@/components/ui/property-box/PropertyBoxSkeletonLoader';
import {
  renderAddressField,
  renderNameField,
} from '@/components/ui/record-display/address-field-renderer';
import {
  renderActorField,
  renderBooleanField,
  renderComplexField,
  renderDateField,
  renderMultiSelectField,
  renderNumberField,
  renderReadOnlyField,
  renderSelectField,
  renderTextField,
} from '@/components/ui/record-display/field-renderers';
import { getDisplayValue } from '@/utils/displayValueHelpers';

type FieldsCardProps = {
  objectMetadataItem: ObjectMetadataItem;
  recordData: RecordGqlNode;
  loading?: boolean;
  onSave?: (updatedData: Record<string, any>) => void;
  readOnly?: boolean;
};

export function FieldsCard({
  objectMetadataItem,
  recordData,
  loading = false,
  onSave,
  readOnly = false,
}: FieldsCardProps) {
  // Track all form data changes instead of single field editing
  const [formData, setFormData] = useState<Record<string, any>>(recordData);
  const [hasChanges, setHasChanges] = useState(false);
  // Update formData when recordData changes
  useEffect(() => {
    setFormData((prevFormData) => {
      // Only update if recordData has changed
      return JSON.stringify(prevFormData) !== JSON.stringify(recordData)
        ? recordData
        : prevFormData;
    });
    setHasChanges(false);
  }, [recordData]);

  // Get all active, non-system fields for display
  const displayFields = objectMetadataItem.fields.filter(
    field => field.isActive && !field.isSystem,
  );

  const handleFieldChange = (fieldName: string, newValue: any) => {
    const updatedFormData = {
      ...formData,
      [fieldName]: newValue,
    };
    setFormData(updatedFormData);
    setHasChanges(true);
  };
  const handleSaveForm = () => {
    if (!onSave || !hasChanges) {
      return;
    }
    onSave(formData);
    setHasChanges(false);
    // Show success toast message when a record is saved
    toast.success('Lưu thông tin thành công', {
      description: 'Đã cập nhật thông tin bản ghi thành công',
    });
  };

  const handleCancelForm = () => {
    setFormData(recordData);
    setHasChanges(false);
  }; // Simplified renderFormField function that delegates to specialized rendering utils
  const renderFormField = (field: any) => {
    const currentValue = formData[field.name];

    // Define editable field types
    const isEditable = [
      'BOOLEAN',
      'DATE',
      'DATE_TIME',
      'SELECT',
      'MULTI_SELECT',
      'TEXT',
      'NUMBER',
      'LINKS',
      'EMAILS',
      'PHONES',
      'ADDRESS',
      'FULL_NAME',
      'ACTOR',
    ].includes(field.type);

    // For non-editable fields, use the display value utility
    if (!isEditable) {
      const displayValue = getDisplayValue(
        currentValue,
        field.type,
        field,
        objectMetadataItem,
      );
      return renderReadOnlyField(displayValue);
    }

    // Use the extracted utility functions for each field type
    switch (field.type) {
      case 'BOOLEAN':
        return renderBooleanField(field, currentValue, handleFieldChange);
      case 'DATE':
      case 'DATE_TIME':
        return renderDateField(field, currentValue, handleFieldChange);
      case 'SELECT':
        return renderSelectField(field, currentValue, handleFieldChange);
      case 'MULTI_SELECT':
        return renderMultiSelectField(field, currentValue, handleFieldChange);
      case 'NUMBER':
        return renderNumberField(field, currentValue, handleFieldChange);
      case 'LINKS':
        return renderComplexField(
          field,
          'LINKS',
          currentValue,
          handleFieldChange,
        );
      case 'EMAILS':
        return renderComplexField(
          field,
          'EMAILS',
          currentValue,
          handleFieldChange,
        );
      case 'PHONES':
        return renderComplexField(
          field,
          'PHONES',
          currentValue,
          handleFieldChange,
        );
      case 'ADDRESS':
        return renderAddressField(field, currentValue, handleFieldChange);
      case 'FULL_NAME':
        return renderNameField(field, currentValue, handleFieldChange);
      case 'ACTOR':
        return renderActorField(field, currentValue, handleFieldChange);
      case 'TEXT':
        return renderTextField(field, currentValue, handleFieldChange);
      default:
        // Fallback for other editable types
        return renderTextField(field, currentValue, handleFieldChange);
    }
  };

  if (loading) {
    return (
      <PropertyBox
        title="Thông tin chi tiết"
        description="Xem và chỉnh sửa thông tin bản ghi"
      >
        <PropertyBoxSkeletonLoader numberOfItems={displayFields.length} />
      </PropertyBox>
    );
  }

  return (
    <PropertyBox
      title="Thông tin chi tiết"
      description="Xem và chỉnh sửa thông tin bản ghi"
    >
      <div className="space-y-4">
        {displayFields.map(field => (
          <div key={field.name} className="field-container">
            {renderFormField(field)}
          </div>
        ))}
        {' '}
        {/* Form Actions */}
        {!readOnly && (
          <div className="flex gap-3 pt-4 border-t">
            <Button
              onClick={handleSaveForm}
              disabled={!hasChanges || loading}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2"
            >
              {loading
                ? (
                    <div className="flex items-center">
                      <svg
                        className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                        />
                      </svg>
                      Đang lưu...
                    </div>
                  )
                : (
                    'Lưu thay đổi'
                  )}
            </Button>
            <Button
              onClick={handleCancelForm}
              variant="outline"
              disabled={!hasChanges || loading}
              className="px-6 py-2"
            >
              Hủy
            </Button>
          </div>
        )}
      </div>
    </PropertyBox>
  );
}

// Add default export to match imports in other files
export default FieldsCard;
