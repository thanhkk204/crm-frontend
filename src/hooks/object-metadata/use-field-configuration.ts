import type { FieldConfig } from '@/types/fields/fields-config';
import type { ValidationErrors } from '@/utils/validations/validation';
import { mapFrontendToBackendRelationType } from '@/constants/relation-metadata-types';
import { FieldMetadataType } from '@/generated/graphql';
import {
  generateFieldName,
  validateFieldConfig,
} from '@/utils/validations/validation';

import { useState } from 'react';
import { toast } from 'sonner';

export const useFieldConfiguration = (
  fieldType: string | null,
  objectMetadataId: string | undefined,
) => {
  const [config, setConfig] = useState<FieldConfig>({
    icon: 'Database',
    label: '',
    name: '',
    description: '',
    syncLabelWithName: true,
    required: false,
    relationType: 'has_many',
    relatedObject: '', // Khởi tạo relatedObject với chuỗi rỗng
    displayField: 'name',
    currency: 'USD',
    format: 'MM/DD/YYYY',
    precision: 0,
    defaultCountryCode: '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [hasAttemptedSave, setHasAttemptedSave] = useState(false);

  const getFieldSettings = (fieldType: string, config: FieldConfig) => {
    switch (fieldType?.toUpperCase()) {
      case 'NUMBER':
        return {
          decimals: config.precision || 0,
          type: config.numberType || 'number',
        };
      case 'CURRENCY':
        return {
          currencyCode: config.currency || 'USD',
          type: 'currency',
        };
      case 'DATE':
      case 'DATE_TIME':
        return {
          displayFormat: config.settings?.displayFormat || 'DEFAULT',
          customFormat: config.settings?.customFormat || undefined,
          type: fieldType?.toLowerCase(),
        };
      case 'SELECT':
        return {
          options: config.options || [],
          type: 'select',
        };
      case 'MULTI_SELECT':
        return {
          options: config.options || [],
          type: 'multiselect',
        };
      case 'TEXT':
        return {
          displayedMaxRows: config.settings?.displayedMaxRows || 0,
          type: fieldType?.toLowerCase(),
        };
      default:
        return {
          type: fieldType?.toLowerCase(),
        };
    }
  };

  const getFieldMetadataType = (type: string) => {
    switch (type?.toUpperCase()) {
      case 'TEXT':
        return FieldMetadataType.TEXT;
      case 'NUMBER':
        return FieldMetadataType.NUMBER;
      case 'BOOLEAN':
        return FieldMetadataType.BOOLEAN;
      case 'DATE':
        return FieldMetadataType.DATE;
      case 'DATE_TIME':
        return FieldMetadataType.DATE_TIME;
      case 'SELECT':
        return FieldMetadataType.SELECT;
      case 'MULTI_SELECT':
        return FieldMetadataType.MULTI_SELECT;
      case 'CURRENCY':
        return FieldMetadataType.CURRENCY;
      case 'EMAILS':
        return FieldMetadataType.EMAILS;
      case 'PHONES':
        return FieldMetadataType.PHONES;
      case 'LINKS':
        return FieldMetadataType.LINKS;
      case 'RATING':
        return FieldMetadataType.RATING;
      case 'ADDRESS':
        return FieldMetadataType.ADDRESS;
      case 'RAW_JSON':
        return FieldMetadataType.RAW_JSON;
      case 'ARRAY':
        return FieldMetadataType.ARRAY;
      case 'UUID':
        return FieldMetadataType.UUID;
      default:
        return FieldMetadataType.TEXT;
    }
  };

  const prepareFieldInput = (config: FieldConfig, fieldType: string) => {
    // Xử lý đặc biệt cho RELATION
    if (fieldType?.toUpperCase() === 'RELATION') {
      console.warn(
        'prepareFieldInput - Preparing RELATION field with config:',
        config,
      );
      // Kiểm tra xem relatedObject có giá trị hợp lệ không

      // Chuyển đổi relationType từ frontend sang backend enum
      const backendRelationType = mapFrontendToBackendRelationType(
        config.relationType,
      );
      console.warn(
        'Mapped relationType:',
        config.relationType,
        'to',
        backendRelationType,
      );
      console.warn(
        'config.relatedObject khi gọi prepareFieldInput:',
        config.relatedObject,
      );

      // Trả về cấu trúc đặc biệt cho RELATION dựa trên dữ liệu thực tế
      const relationInput = {
        relationType: backendRelationType, // Sử dụng giá trị đã convert
        field: {
          label: config.label,
          icon: config.icon || 'IconRelationOneToMany',
          description: config.description || '',
          name: config.name,
        },
        objectMetadataId,
        connect: {
          field: {
            label: config.label || '',
            icon: config.icon || 'IconTargetArrow',
            name: config.name || '',
          },
          objectMetadataId: config.relatedObject, // Đảm bảo không trả về chuỗi rỗng
        },
      };

      console.warn(
        'Final relationInput:',
        JSON.stringify(relationInput, null, 2),
      );
      return relationInput;
    }

    // Xử lý bình thường cho các loại field khác
    const settings = getFieldSettings(fieldType, config);
    const isSelectType
      = fieldType?.toUpperCase() === 'SELECT'
        || fieldType?.toUpperCase() === 'MULTI_SELECT';
    const isPhoneType = fieldType?.toUpperCase() === 'PHONES';

    let options;
    if (isSelectType && Array.isArray(settings.options)) {
      const COLORS = [
        'sky',
        'green',
        'turquoise',
        'yellow',
        'red',
        'purple',
        'blue',
        'orange',
      ];
      options = settings.options.map((opt: any, idx: number) => ({
        id:
          opt.id
          || (typeof crypto !== 'undefined' && crypto.randomUUID
            ? crypto.randomUUID()
            : `${Date.now()}-${idx}`),
        label: opt.label,
        value: (opt.value || opt.label || `OPTION_${idx + 1}`)
          .toUpperCase()
          .replace(/\s+/g, '_'),
        color: opt.color || COLORS[idx % COLORS.length],
        position: idx,
      }));
    }

    const finalFieldName
      = config.syncLabelWithName && config.label
        ? generateFieldName(config.label)
        : config.name;

    let defaultValue;
    if (isPhoneType) {
      defaultValue = {
        primaryPhoneNumber: '\'\'',
        primaryPhoneCountryCode: '\'\'',
        primaryPhoneCallingCode: '\'\'',
        additionalPhones: null,
      };
    } else if (fieldType?.toUpperCase() === 'ADDRESS') {
      defaultValue = {
        addressStreet1: config.defaultValue?.addressStreet1 || '\'\'',
        addressStreet2: config.defaultValue?.addressStreet2 || null,
        addressCity: config.defaultValue?.addressCity || null,
        addressState: config.defaultValue?.addressState || null,
        addressPostcode: config.defaultValue?.addressPostcode || null,
        addressCountry: config.defaultCountry
          ? `'${config.defaultCountry}'`
          : null,
        addressLat: config.defaultValue?.addressLat || null,
        addressLng: config.defaultValue?.addressLng || null,
      };
    } else if (fieldType?.toUpperCase() === 'CURRENCY') {
      // Ensure the currency code has exactly one set of quotes
      const currencyCode = config.currency || 'USD';
      console.warn('Currency defaultValue before processing:', currencyCode);

      // Strip any existing quotes first
      let cleanCurrencyCode = currencyCode;
      if (
        cleanCurrencyCode.startsWith('\'')
        && cleanCurrencyCode.endsWith('\'')
      ) {
        cleanCurrencyCode = cleanCurrencyCode.slice(1, -1);
      }

      // Then add exactly one set of quotes
      const processedCurrencyCode = `${cleanCurrencyCode}`;

      console.warn(
        'Currency defaultValue after processing:',
        processedCurrencyCode,
      );

      defaultValue = {
        amountMicros: null,
        currencyCode: processedCurrencyCode,
      };
    } else if (config.defaultValue) {
      defaultValue = `'${config.defaultValue}'`;
    }

    const textSettings
      = fieldType?.toUpperCase() === 'TEXT'
        ? { displayedMaxRows: settings.displayedMaxRows }
        : {};
    const dateTimeSettings
      = fieldType?.toUpperCase() === 'DATE'
        || fieldType?.toUpperCase() === 'DATE_TIME'
        ? {
            displayFormat: settings.displayFormat,
            customFormat: settings.customFormat,
          }
        : {};

    return {
      description: config.description || '',
      icon: config.icon || 'IconDatabase',
      label: config.label,
      name: finalFieldName,
      isLabelSyncedWithName: config.syncLabelWithName,
      objectMetadataId,
      type: getFieldMetadataType(fieldType),
      defaultValue,
      ...(isSelectType && options ? { options } : {}),
      ...(fieldType?.toUpperCase() === 'TEXT'
        ? { settings: textSettings }
        : {}),
      ...(fieldType?.toUpperCase() === 'DATE'
        || fieldType?.toUpperCase() === 'DATE_TIME'
        ? { settings: dateTimeSettings }
        : {}),
    };
  };

  const validateAndSave = async (
    onSave: (fieldInput: any) => Promise<void>,
  ) => {
    setHasAttemptedSave(true);

    if (!fieldType) {
      toast.error('Field type is missing');
      return;
    }

    if (!objectMetadataId) {
      toast.error('Object metadata not found');
      return;
    }

    console.warn(
      'IMPORTANT: useFieldConfiguration - config before validation:',
      JSON.stringify(config, null, 2),
    ); // Log full config with better formatting
    const validationErrors = validateFieldConfig(config, fieldType);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      console.error(
        'Validation Errors (useFieldConfiguration):',
        validationErrors,
      ); // Đổi tên log để phân biệt
      toast.error('Please fix the validation errors before saving');
      return;
    }

    setIsLoading(true);

    try {
      const fieldInput = prepareFieldInput(config, fieldType);
      await onSave(fieldInput);
    } catch (error) {
      console.error('Error creating field:', error);

      toast.error(error instanceof Error ? error.message : String(error));
    } finally {
      setIsLoading(false);
    }
  };

  return {
    config,
    setConfig,
    isLoading,
    errors,
    hasAttemptedSave,
    validateAndSave,
  };
};
