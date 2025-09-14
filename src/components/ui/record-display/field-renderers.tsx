import type { ChangeEvent } from 'react';
import React from 'react';
import CheckboxField from '@/components/custom-fields/control-field/checkbox-field';
import DatePickerV2Field from '@/components/custom-fields/date-picker-field/date-picker-v2-field';
import { SelectField } from '@/components/custom-fields/select-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import TextAreaField from '@/components/custom-fields/text-field/textarea-field';
import { Checkbox } from '@/components/shadcn-ui/checkbox';
import ChipGroup from '@/components/ui/ChipGroup';

type FieldType = {
  name: string;
  label: string;
  type: string;
  options?: Array<{
    value: string;
    label: string;
    color?: string;
    id?: string;
    position?: number;
  }>;
};

/**
 * Renders a boolean field with checkbox input
 */
export const renderBooleanField = (
  field: FieldType,
  value: any,
  onChange: (fieldName: string, value: any) => void,
) => {
  return (
    <CheckboxField
      label={field.label}
      checked={value === true || value === 'true'}
      onCheckedChange={(checked: boolean) => onChange(field.name, checked)}
    />
  );
};

/**
 * Renders a date or datetime field with date picker
 */
export const renderDateField = (
  field: FieldType,
  value: any,
  onChange: (fieldName: string, value: any) => void,
) => {
  return (
    <DatePickerV2Field
      selected={value ? new Date(value) : undefined}
      onSelect={(newValue: Date | undefined) =>
        onChange(field.name, newValue?.toISOString() || null)}
      label={field.label}
      placeholder={`Chọn ${field.label.toLowerCase()}...`}
    />
  );
};

/**
 * Renders a single select field with dropdown
 */
export const renderSelectField = (
  field: FieldType,
  value: any,
  onChange: (fieldName: string, value: any) => void,
) => {
  const selectOptions
    = field.options?.map(option => ({
      value: option.value,
      label: option.label,
    })) || [];

  const selectedValue
    = typeof value === 'string'
      || typeof value === 'number'
      || typeof value === 'boolean'
      ? value
      : undefined;

  return (
    <SelectField
      selected={selectedValue}
      onChangeSelected={(newValue: string | number | boolean | undefined) =>
        onChange(field.name, newValue)}
      label={field.label}
      options={selectOptions}
      placeholder={`Chọn ${field.label.toLowerCase()}...`}
    />
  );
};

/**
 * Renders work policy field with checkboxes
 */
export const renderWorkPolicyField = (
  field: FieldType,
  value: any,
  onChange: (fieldName: string, value: any) => void,
) => {
  const workPolicyOptions
    = field.options?.map(option => ({
      value: option.value,
      label: option.label,
      color: option.color,
    })) || [];
  // Convert value to array if it's a string or ensure it's an array
  let selectedValues: string[] = [];
  if (typeof value === 'string') {
    // Handle JSON string format
    try {
      selectedValues = JSON.parse(value);
    } catch (error) {
      console.warn('Invalid JSON format for workPolicy field:', error);
      // If not JSON, split comma-separated values
      selectedValues = value
        .split(',')
        .map((v: string) => v.trim())
        .filter(Boolean);
    }
  } else if (Array.isArray(value)) {
    selectedValues = value;
  }

  return (
    <div className="w-full">
      <label className="block mb-2 text-sm font-medium text-gray-700">
        {field.label}
      </label>
      <div className="flex flex-wrap gap-4">
        {workPolicyOptions.map(option => (
          <div key={option.value} className="flex items-center gap-2">
            <Checkbox
              id={`${field.name}-${option.value}`}
              checked={selectedValues.includes(option.value)}
              onClick={() => {
                const isSelected = selectedValues.includes(option.value);
                const newValues = isSelected
                  ? selectedValues.filter(v => v !== option.value)
                  : [...selectedValues, option.value];
                onChange(field.name, newValues);
              }}
              className="h-4 w-4"
            />
            <label
              htmlFor={`${field.name}-${option.value}`}
              className="text-sm leading-none cursor-pointer"
            >
              {option.label}
            </label>
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * Renders a generic multi-select field
 */
export const renderMultiSelectField = (
  field: FieldType,
  value: any,
  onChange: (fieldName: string, value: any) => void,
) => {
  if (field.name === 'workPolicy') {
    return renderWorkPolicyField(field, value, onChange);
  }

  // Generic handling for other MULTI_SELECT fields
  return (
    <div className="w-full">
      <label className="block mb-2 text-sm font-medium text-gray-700">
        {field.label}
      </label>
      <p className="text-sm text-gray-500">
        No UI implemented for this multi-select field type
      </p>
    </div>
  );
};

/**
 * Renders a number field
 */
export const renderNumberField = (
  field: FieldType,
  value: any,
  onChange: (fieldName: string, value: any) => void,
) => {
  return (
    <InputField
      value={value !== null && value !== undefined ? String(value) : ''}
      onChange={(e: ChangeEvent<HTMLInputElement>) =>
        onChange(field.name, Number.parseFloat(e.target.value))}
      label={field.label}
      type="number"
      placeholder={`Nhập ${field.label.toLowerCase()}...`}
    />
  );
};

/**
 * Renders a text field or textarea based on field name
 */
export const renderTextField = (
  field: FieldType,
  value: any,
  onChange: (fieldName: string, value: any) => void,
) => {
  if (field.name.includes('description') || field.name.includes('note')) {
    return (
      <TextAreaField
        value={String(value ?? '')}
        onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
          onChange(field.name, e.target.value)}
        label={field.label}
        rows={3}
        placeholder={`Nhập ${field.label.toLowerCase()}...`}
      />
    );
  }

  return (
    <InputField
      value={String(value ?? '')}
      onChange={(e: ChangeEvent<HTMLInputElement>) =>
        onChange(field.name, e.target.value)}
      label={field.label}
      type="text"
      placeholder={`Nhập ${field.label.toLowerCase()}...`}
    />
  );
};

/**
 * Extracts actor name from complex actor object
 */
export const getActorNameValue = (value: any): string => {
  if (typeof value !== 'object' || value === null) {
    return '';
  }

  return (
    value.name
    || (value.workspaceMember?.name
      ? `${value.workspaceMember.name.firstName || ''} ${value.workspaceMember.name.lastName || ''}`.trim()
      : '')
    || value.user?.displayName
    || ''
    || ''
  );
};

/**
 * Renders an actor field for createdBy or other actor types
 */
export const renderActorField = (
  field: FieldType,
  value: any,
  onChange: (fieldName: string, value: any) => void,
) => {
  // Special handling for createdBy field
  if (field.name === 'createdBy') {
    const nameValue = getActorNameValue(value);

    return (
      <div className="text-gray-700 break-words">
        <div className="text-sm font-medium text-gray-700 mb-1">
          {field.label}
        </div>
        <div>{nameValue}</div>
        {value?.source && (
          <div className="text-xs text-gray-500 mt-1">{`Source: ${value.source}`}</div>
        )}
      </div>
    );
  }

  // Default handling for other ACTOR fields
  const nameValue = getActorNameValue(value);

  return (
    <InputField
      value={String(nameValue)}
      onChange={(e: ChangeEvent<HTMLInputElement>) => {
        // Typically ACTOR fields are read-only, but providing change handler for consistency
        onChange(field.name, {
          ...(typeof value === 'object' && value !== null ? value : {}),
          name: e.target.value,
        });
      }}
      label={field.label || field.name}
      type="text"
      placeholder={`${field.label || field.name}`}
      disabled={true} // Actor fields are typically not directly editable
    />
  );
};

/**
 * Renders complex fields like links, emails, phones
 */
export const renderComplexField = (
  field: FieldType,
  type: 'LINKS' | 'EMAILS' | 'PHONES',
  value: any,
  onChange: (fieldName: string, value: any) => void,
) => {
  switch (type) {
    case 'LINKS':
      return (
        <InputField
          value={
            typeof value === 'object' && value !== null
              ? (value.primaryLinkUrl ?? '')
              : ''
          }
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            onChange(field.name, {
              ...(typeof value === 'object' && value !== null ? value : {}),
              primaryLinkUrl: e.target.value,
              // Keep existing secondary links and label if any
              primaryLinkLabel:
                typeof value === 'object' ? (value.primaryLinkLabel ?? '') : '',
              secondaryLinks:
                typeof value === 'object' ? (value.secondaryLinks ?? []) : [],
            })}
          label={`${field.label} (URL)`}
          type="url"
          placeholder="https://example.com"
        />
      );

    case 'EMAILS':
      return (
        <InputField
          value={
            typeof value === 'object' && value !== null
              ? (value.primaryEmail ?? '')
              : ''
          }
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            onChange(field.name, {
              ...(typeof value === 'object' && value !== null ? value : {}),
              primaryEmail: e.target.value,
              // Keep existing additional emails if any
              additionalEmails:
                typeof value === 'object' ? (value.additionalEmails ?? []) : [],
            })}
          label={field.label}
          type="email"
          placeholder="email@example.com"
        />
      );

    case 'PHONES':
      return (
        <InputField
          value={
            typeof value === 'object' && value !== null
              ? (value.primaryPhoneNumber ?? '')
              : ''
          }
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            onChange(field.name, {
              ...(typeof value === 'object' && value !== null ? value : {}),
              primaryPhoneNumber: e.target.value,
              // Keep existing calling code and additional phones if any
              primaryPhoneCallingCode:
                typeof value === 'object'
                  ? (value.primaryPhoneCallingCode ?? '+84')
                  : '+84',
              primaryPhoneCountryCode:
                typeof value === 'object'
                  ? (value.primaryPhoneCountryCode ?? '')
                  : '',
              additionalPhones:
                typeof value === 'object' ? (value.additionalPhones ?? []) : [],
            })}
          label={field.label}
          type="tel"
          placeholder="+84..."
        />
      );
  }
};

/**
 * Renders non-editable fields based on display value
 */
export const renderReadOnlyField = (displayValue: any) => {
  if (Array.isArray(displayValue)) {
    return <ChipGroup items={displayValue} />;
  }

  return (
    <div className="text-gray-700 break-words">
      {String(displayValue ?? '')}
    </div>
  );
};
