import type { FieldConfig } from '@/types/fields/fields-config';

export type ValidationErrors = {
  [key: string]: string;
};

export const FIELD_NAME_MAXIMUM_LENGTH = 50;

export function validateFieldConfig(config: FieldConfig, fieldType: string): ValidationErrors {
  const errors: ValidationErrors = {};

  // Common validation
  if (!config.label?.trim()) {
    errors.label = 'Field label is required';
  }

  if (!config.name?.trim()) {
    errors.name = 'Field name is required';
  } else {
    if (config.name.length > FIELD_NAME_MAXIMUM_LENGTH) {
      errors.name = `Field name cannot exceed ${FIELD_NAME_MAXIMUM_LENGTH} characters`;
    }

    // Check for valid field name format
    if (!/^[a-z]\w*$/i.test(config.name)) {
      errors.name = 'Field name must start with a letter and contain only letters, numbers, and underscores';
    }
  }

  // Field type specific validation
  switch (fieldType) {
    case 'SELECT':
    case 'MULTI_SELECT':
      if (!config.options || config.options.length === 0) {
        errors.options = 'At least one option is required';
      } else {
        // Check for duplicate option values
        const values = config.options.map(opt => opt.value).filter(Boolean);
        const uniqueValues = new Set(values);
        if (values.length !== uniqueValues.size) {
          errors.options = 'Option values must be unique';
        }

        // Check for empty option labels or values
        const hasEmptyOptions = config.options.some(opt => !opt.label?.trim() || !opt.value?.trim());
        if (hasEmptyOptions) {
          errors.options = 'All options must have both label and value';
        }
      }
      break;

    case 'RELATION':
      if (!config.relatedObject) {
        errors.relatedObject = 'Related object is required';
      }
      break;

    case 'NUMBER':
      if (config.min !== undefined && config.max !== undefined && config.min > config.max) {
        errors.min = 'Minimum value cannot be greater than maximum value';
      }
      if (config.precision !== undefined && (config.precision < 0 || config.precision > 10)) {
        errors.precision = 'Precision must be between 0 and 10';
      }
      break;

    case 'TEXT':
      if (config.minLength !== undefined && config.maxLength !== undefined && config.minLength > config.maxLength) {
        errors.minLength = 'Minimum length cannot be greater than maximum length';
      }
      if (config.maxLength !== undefined && config.maxLength < 1) {
        errors.maxLength = 'Maximum length must be at least 1';
      }
      break;

    case 'CURRENCY':
      if (config.min !== undefined && config.max !== undefined && config.min > config.max) {
        errors.min = 'Minimum amount cannot be greater than maximum amount';
      }
      break;
  }

  return errors;
}

export function generateFieldName(label: string): string {
  return label
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, '_')
    .substring(0, FIELD_NAME_MAXIMUM_LENGTH);
}
