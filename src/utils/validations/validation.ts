import type { FieldConfig } from '@/types/fields/fields-config';

export type ValidationErrors = {
  [key: string]: string;
};

export const FIELD_NAME_MAXIMUM_LENGTH = 50;

export function validateFieldConfig(
  config: FieldConfig,
  fieldType: string,
): ValidationErrors {
  console.warn('validateFieldConfig - config:', config);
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
    if (!/^[a-z]\w*$/i.test(config.name) || config.name.includes(' ')) {
      errors.name
        = 'Field name must start with a letter and contain only letters, numbers, and underscores';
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
        const hasEmptyOptions = config.options.some(
          opt => !opt.label?.trim() || !opt.value?.trim(),
        );
        if (hasEmptyOptions) {
          errors.options = 'All options must have both label and value';
        }
      }
      break;

    case 'RELATION':
      // Bỏ validate ở đây vì chúng ta sẽ xử lý RELATION theo luồng riêng
      // RELATION không sử dụng relatedObject đơn giản mà dùng cấu trúc phức tạp hơn
      // với fromObjectMetadataId và toObjectMetadataId
      console.warn(
        'RELATION field type detected - skipping validation for relatedObject',
      );
      break;

    case 'NUMBER':
      if (
        config.min !== undefined
        && config.max !== undefined
        && config.min > config.max
      ) {
        errors.min = 'Minimum value cannot be greater than maximum value';
      }
      if (
        config.precision !== undefined
        && (config.precision < 0 || config.precision > 10)
      ) {
        errors.precision = 'Precision must be between 0 and 10';
      }
      break;

    case 'TEXT':
      // No additional validation needed for text fields
      break;

    case 'CURRENCY':
      if (
        config.min !== undefined
        && config.max !== undefined
        && config.min > config.max
      ) {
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
    .replace(/\s+/g, ' ')
    .split(' ')
    .map((word, index) =>
      index === 0 ? word : word.charAt(0).toUpperCase() + word.slice(1),
    )
    .join('')
    .substring(0, FIELD_NAME_MAXIMUM_LENGTH);
}
