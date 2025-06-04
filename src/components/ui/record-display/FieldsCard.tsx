'use client';

import type { ObjectMetadataItem } from '@/types/graphql';
import type { RecordGqlNode } from '@/types/graphql/record/RecordGqlNode';
import type { ChangeEvent } from 'react';
import CheckboxField from '@/components/custom-fields/control-field/checkbox-field';
import DatePickerV2Field from '@/components/custom-fields/date-picker-field/date-picker-v2-field';
import { SelectField } from '@/components/custom-fields/select-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import TextAreaField from '@/components/custom-fields/text-field/textarea-field';
import { Button } from '@/components/shadcn-ui/button';
import ChipGroup from '@/components/ui/ChipGroup';
import { PropertyBox } from '@/components/ui/property-box/PropertyBox';
import { PropertyBoxSkeletonLoader } from '@/components/ui/property-box/PropertyBoxSkeletonLoader';
import { getDisplayValue } from '@/utils/displayValueHelpers';
import { useEffect, useState } from 'react';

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
    setFormData(recordData);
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
  };

  const handleCancelForm = () => {
    setFormData(recordData);
    setHasChanges(false);
  };

  const renderFormField = (field: any) => {
    const currentValue = formData[field.name];

    // Determine if the field should have an editable input field
    const isEditable = [
      'BOOLEAN',
      'DATE',
      'DATE_TIME',
      'SELECT',
      'TEXT',
      'NUMBER',
      'LINKS', // Assuming primary link is editable
      'EMAILS', // Assuming primary email is editable
      'PHONES', // Assuming primary phone is editable
      'ADDRESS', // Assuming address subfields are editable
      'FULL_NAME', // Assuming name subfields are editable
      // Add other editable types here
    ].includes(field.type);

    if (!isEditable) {
      // For non-editable fields, display using getDisplayValue
      const displayValue = getDisplayValue(currentValue, field.type, field, objectMetadataItem);

      if (Array.isArray(displayValue)) {
        return <ChipGroup items={displayValue} />;
      }

      // Ensure non-array display values are strings
      return <div className="text-gray-700 break-words">{String(displayValue ?? '')}</div>;
    }

    // Render editable fields
    switch (field.type) {
      case 'BOOLEAN':
        // CheckboxField likely handles label click internally when provided with a change handler
        return (
          <CheckboxField
            label={field.label}
            checked={currentValue === true || currentValue === 'true'}
            onCheckedChange={(checked: boolean) => handleFieldChange(field.name, checked)}
          />
        );

      case 'DATE':
      case 'DATE_TIME':
        // DatePickerV2Field expects Date object for 'selected' and returns Date | undefined for 'onSelect'
        return (
          <DatePickerV2Field
            selected={currentValue ? new Date(currentValue) : undefined}
            onSelect={(newValue: Date | undefined) => handleFieldChange(field.name, newValue?.toISOString() || null)}
            label={field.label}
            placeholder={`Chọn ${field.label.toLowerCase()}...`}
          />
        );

      case 'SELECT': {
        const selectOptions = field.options?.map((option: any) => ({
          value: option.value,
          label: option.label,
        })) || [];
        // SelectField (single select) expects string | number | boolean | undefined for 'selected'
        // and returns string | number | boolean | undefined for 'onChangeSelected'
        // Check if currentValue matches the allowed types for IOptionSelect['value']
        const selectedValue = typeof currentValue === 'string' || typeof currentValue === 'number' || typeof currentValue === 'boolean'
          ? currentValue
          : undefined;
        return (
          <SelectField
            selected={selectedValue}
            onChangeSelected={(value: string | number | boolean | undefined) => handleFieldChange(field.name, value)}
            label={field.label}
            options={selectOptions}
            placeholder={`Chọn ${field.label.toLowerCase()}...`}
          />
        );
      }

      case 'TEXT':
        // InputField expects string
        if (field.name.includes('description') || field.name.includes('note')) {
          return (
            <TextAreaField
              value={String(currentValue ?? '')}
              onChange={(e: ChangeEvent<HTMLTextAreaElement>) => handleFieldChange(field.name, e.target.value)}
              label={field.label}
              rows={3}
              placeholder={`Nhập ${field.label.toLowerCase()}...`}
            />
          );
        }
        return (
          <InputField
            value={String(currentValue ?? '')}
            onChange={(e: ChangeEvent<HTMLInputElement>) => handleFieldChange(field.name, e.target.value)}
            label={field.label}
            type="text"
            placeholder={`Nhập ${field.label.toLowerCase()}...`}
          />
        );

      case 'NUMBER':
        // InputField with type="number" expects string or number
        return (
          <InputField
            value={currentValue !== null && currentValue !== undefined ? String(currentValue) : ''}
            onChange={(e: ChangeEvent<HTMLInputElement>) => handleFieldChange(field.name, Number.parseFloat(e.target.value))}
            label={field.label}
            type="number"
            placeholder={`Nhập ${field.label.toLowerCase()}...`}
          />
        );

      case 'LINKS':
        // Assuming only primaryLinkUrl is directly editable via a single input
        // InputField expects string
        return (
          <InputField
            value={typeof currentValue === 'object' && currentValue !== null ? currentValue.primaryLinkUrl ?? '' : ''}
            onChange={(e: ChangeEvent<HTMLInputElement>) => handleFieldChange(field.name, {
              ...(typeof currentValue === 'object' && currentValue !== null ? currentValue : {}),
              primaryLinkUrl: e.target.value,
              // Keep existing secondary links and label if any
              primaryLinkLabel: typeof currentValue === 'object' ? currentValue.primaryLinkLabel ?? '' : '',
              secondaryLinks: typeof currentValue === 'object' ? currentValue.secondaryLinks ?? [] : [],
            })}
            label={`${field.label} (URL)`}
            type="url"
            placeholder="https://example.com"
          />
        );

      case 'EMAILS':
        // Assuming only primaryEmail is directly editable via a single input
        // InputField expects string
        return (
          <InputField
            value={typeof currentValue === 'object' && currentValue !== null ? currentValue.primaryEmail ?? '' : ''}
            onChange={(e: ChangeEvent<HTMLInputElement>) => handleFieldChange(field.name, {
              ...(typeof currentValue === 'object' && currentValue !== null ? currentValue : {}),
              primaryEmail: e.target.value,
              // Keep existing additional emails if any
              additionalEmails: typeof currentValue === 'object' ? currentValue.additionalEmails ?? [] : [],
            })}
            label={field.label}
            type="email"
            placeholder="email@example.com"
          />
        );

      case 'PHONES':
        // Assuming only primaryPhoneNumber is directly editable via a single input
        // InputField expects string
        return (
          <InputField
            value={typeof currentValue === 'object' && currentValue !== null ? currentValue.primaryPhoneNumber ?? '' : ''}
            onChange={(e: ChangeEvent<HTMLInputElement>) => handleFieldChange(field.name, {
              ...(typeof currentValue === 'object' && currentValue !== null ? currentValue : {}),
              primaryPhoneNumber: e.target.value,
              // Keep existing calling code and additional phones if any
              primaryPhoneCallingCode: typeof currentValue === 'object' ? currentValue.primaryPhoneCallingCode ?? '+84' : '+84',
              primaryPhoneCountryCode: typeof currentValue === 'object' ? currentValue.primaryPhoneCountryCode ?? '' : '',
              additionalPhones: typeof currentValue === 'object' ? currentValue.additionalPhones ?? [] : [],
            })}
            label={field.label}
            type="tel"
            placeholder="+84..."
          />
        );

      case 'ADDRESS':
        // Provide separate inputs for address subfields, InputField expects string
        return (
          <div className="space-y-2">
            <InputField
              value={typeof currentValue === 'object' && currentValue !== null ? currentValue.addressStreet1 ?? '' : ''}
              onChange={(e: ChangeEvent<HTMLInputElement>) => handleFieldChange(field.name, {
                ...(typeof currentValue === 'object' && currentValue !== null ? currentValue : {}),
                addressStreet1: e.target.value,
                addressStreet2: typeof currentValue === 'object' ? currentValue.addressStreet2 ?? '' : '',
                addressCity: typeof currentValue === 'object' ? currentValue.addressCity ?? '' : '',
                addressState: typeof currentValue === 'object' ? currentValue.addressState ?? '' : '',
                addressPostcode: typeof currentValue === 'object' ? currentValue.addressPostcode ?? '' : '',
                addressCountry: typeof currentValue === 'object' ? currentValue.addressCountry ?? '' : '',
                addressLat: typeof currentValue === 'object' ? currentValue.addressLat ?? null : null,
                addressLng: typeof currentValue === 'object' ? currentValue.addressLng ?? null : null,
              })}
              label={`${field.label} - Địa chỉ`}
              type="text"
              placeholder="Số nhà, đường..."
            />
            <InputField
              value={typeof currentValue === 'object' && currentValue !== null ? currentValue.addressStreet2 ?? '' : ''}
              onChange={(e: ChangeEvent<HTMLInputElement>) => handleFieldChange(field.name, {
                ...(typeof currentValue === 'object' && currentValue !== null ? currentValue : {}),
                addressStreet1: typeof currentValue === 'object' ? currentValue.addressStreet1 ?? '' : '',
                addressStreet2: e.target.value,
                addressCity: typeof currentValue === 'object' ? currentValue.addressCity ?? '' : '',
                addressState: typeof currentValue === 'object' ? currentValue.addressState ?? '' : '',
                addressPostcode: typeof currentValue === 'object' ? currentValue.addressPostcode ?? '' : '',
                addressCountry: typeof currentValue === 'object' ? currentValue.addressCountry ?? '' : '',
                addressLat: typeof currentValue === 'object' ? currentValue.addressLat ?? null : null,
                addressLng: typeof currentValue === 'object' ? currentValue.addressLng ?? null : null,
              })}
              label="Địa chỉ dòng 2"
              type="text"
              placeholder="Căn hộ, P.O. box..."
            />
            <InputField
              value={typeof currentValue === 'object' && currentValue !== null ? currentValue.addressCity ?? '' : ''}
              onChange={(e: ChangeEvent<HTMLInputElement>) => handleFieldChange(field.name, {
                ...(typeof currentValue === 'object' && currentValue !== null ? currentValue : {}),
                addressStreet1: typeof currentValue === 'object' ? currentValue.addressStreet1 ?? '' : '',
                addressStreet2: typeof currentValue === 'object' ? currentValue.addressStreet2 ?? '' : '',
                addressCity: e.target.value,
                addressState: typeof currentValue === 'object' ? currentValue.addressState ?? '' : '',
                addressPostcode: typeof currentValue === 'object' ? currentValue.addressPostcode ?? '' : '',
                addressCountry: typeof currentValue === 'object' ? currentValue.addressCountry ?? '' : '',
                addressLat: typeof currentValue === 'object' ? currentValue.addressLat ?? null : null,
                addressLng: typeof currentValue === 'object' ? currentValue.addressLng ?? null : null,
              })}
              label="Thành phố"
              type="text"
              placeholder="Thành phố..."
            />
            <div className="flex gap-2">
              <InputField
                value={typeof currentValue === 'object' && currentValue !== null ? currentValue.addressState ?? '' : ''}
                onChange={(e: ChangeEvent<HTMLInputElement>) => handleFieldChange(field.name, {
                  ...(typeof currentValue === 'object' && currentValue !== null ? currentValue : {}),
                  addressStreet1: typeof currentValue === 'object' ? currentValue.addressStreet1 ?? '' : '',
                  addressStreet2: typeof currentValue === 'object' ? currentValue.addressStreet2 ?? '' : '',
                  addressCity: typeof currentValue === 'object' ? currentValue.addressCity ?? '' : '',
                  addressState: e.target.value,
                  addressPostcode: typeof currentValue === 'object' ? currentValue.addressPostcode ?? '' : '',
                  addressCountry: typeof currentValue === 'object' ? currentValue.addressCountry ?? '' : '',
                  addressLat: typeof currentValue === 'object' ? currentValue.addressLat ?? null : null,
                  addressLng: typeof currentValue === 'object' ? currentValue.addressLng ?? null : null,
                })}
                label="Tỉnh/Bang"
                type="text"
                placeholder="Tỉnh/Bang..."
              />
              <InputField
                value={typeof currentValue === 'object' && currentValue !== null ? currentValue.addressPostcode ?? '' : ''}
                onChange={(e: ChangeEvent<HTMLInputElement>) => handleFieldChange(field.name, {
                  ...(typeof currentValue === 'object' && currentValue !== null ? currentValue : {}),
                  addressStreet1: typeof currentValue === 'object' ? currentValue.addressStreet1 ?? '' : '',
                  addressStreet2: typeof currentValue === 'object' ? currentValue.addressStreet2 ?? '' : '',
                  addressCity: typeof currentValue === 'object' ? currentValue.addressCity ?? '' : '',
                  addressState: typeof currentValue === 'object' ? currentValue.addressState ?? '' : '',
                  addressPostcode: e.target.value,
                  addressCountry: typeof currentValue === 'object' ? currentValue.addressCountry ?? '' : '',
                  addressLat: typeof currentValue === 'object' ? currentValue.addressLat ?? null : null,
                  addressLng: typeof currentValue === 'object' ? currentValue.addressLng ?? null : null,
                })}
                label="Mã bưu điện"
                type="text"
                placeholder="Mã bưu điện..."
              />
            </div>
            <InputField
              value={typeof currentValue === 'object' && currentValue !== null ? currentValue.addressCountry ?? '' : ''}
              onChange={(e: ChangeEvent<HTMLInputElement>) => handleFieldChange(field.name, {
                ...(typeof currentValue === 'object' && currentValue !== null ? currentValue : {}),
                addressStreet1: typeof currentValue === 'object' ? currentValue.addressStreet1 ?? '' : '',
                addressStreet2: typeof currentValue === 'object' ? currentValue.addressStreet2 ?? '' : '',
                addressCity: typeof currentValue === 'object' ? currentValue.addressCity ?? '' : '',
                addressState: typeof currentValue === 'object' ? currentValue.addressState ?? '' : '',
                addressPostcode: typeof currentValue === 'object' ? currentValue.addressPostcode ?? '' : '',
                addressCountry: e.target.value,
                addressLat: typeof currentValue === 'object' ? currentValue.addressLat ?? null : null,
                addressLng: typeof currentValue === 'object' ? currentValue.addressLng ?? null : null,
              })}
              label="Quốc gia"
              type="text"
              placeholder="Quốc gia..."
            />
          </div>
        );

      case 'FULL_NAME':
        // Provide separate inputs for name subfields, InputField expects string
        return (
          <div className="flex gap-2">
            <InputField
              value={typeof currentValue === 'object' && currentValue !== null ? currentValue.firstName ?? '' : ''}
              onChange={(e: ChangeEvent<HTMLInputElement>) => handleFieldChange(field.name, {
                ...(typeof currentValue === 'object' && currentValue !== null ? currentValue : {}),
                firstName: e.target.value,
                lastName: typeof currentValue === 'object' ? currentValue.lastName ?? '' : '',
              })}
              label="Họ"
              type="text"
              placeholder="Nhập họ..."
            />
            <InputField
              value={typeof currentValue === 'object' && currentValue !== null ? currentValue.lastName ?? '' : ''}
              onChange={(e: ChangeEvent<HTMLInputElement>) => handleFieldChange(field.name, {
                ...(typeof currentValue === 'object' && currentValue !== null ? currentValue : {}),
                firstName: typeof currentValue === 'object' ? currentValue.firstName ?? '' : '',
                lastName: e.target.value,
              })}
              label="Tên"
              type="text"
              placeholder="Nhập tên..."
            />
          </div>
        );

        // Add cases for other editable field types if needed

      default:
        // Fallback for other editable types - ensure value is string
        return (
          <InputField
            value={String(currentValue ?? '')}
            onChange={(e: ChangeEvent<HTMLInputElement>) => handleFieldChange(field.name, e.target.value)}
            label={field.label}
            type="text"
            placeholder={`Nhập ${field.label.toLowerCase()}...`}
            // Note: This will still show string representation for complex types not handled above
          />
        );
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

        {/* Form Actions */}
        {!readOnly && (
          <div className="flex gap-3 pt-4 border-t">
            <Button
              onClick={handleSaveForm}
              disabled={!hasChanges}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2"
            >
              Lưu thay đổi
            </Button>
            <Button
              onClick={handleCancelForm}
              variant="outline"
              disabled={!hasChanges}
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
