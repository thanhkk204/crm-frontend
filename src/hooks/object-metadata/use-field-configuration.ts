import type { FieldConfig } from '@/types/fields/fields-config';
import type { ValidationErrors } from '@/utils/validations/validation';
import { FieldMetadataType } from '@/generated/graphql';
import { generateFieldName, validateFieldConfig } from '@/utils/validations/validation';

import { useState } from 'react';
import { toast } from 'sonner';

export const useFieldConfiguration = (fieldType: string | null, objectMetadataId: string | undefined) => {
  const [config, setConfig] = useState<FieldConfig>({
    icon: 'Database',
    label: '',
    name: '',
    description: '',
    syncLabelWithName: true,
    required: false,
    relationType: 'has_many',
    displayField: 'name',
    includeCountry: true,
    includeState: true,
    includeCity: true,
    includeZip: true,
    currency: 'USD',
    format: 'MM/DD/YYYY',
    precision: 0,
    defaultCountryCode: 'US',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [hasAttemptedSave, setHasAttemptedSave] = useState(false);

  const getFieldSettings = (fieldType: string, config: FieldConfig) => {
    switch (fieldType.toLowerCase()) {
      case 'number':
        return {
          decimals: config.precision || 0,
          type: config.numberType || 'number',
        };
      case 'currency':
        return {
          currencyCode: config.currency || 'USD',
          type: 'currency',
        };
      case 'date':
        return {
          displayAsRelativeDate: false,
          type: 'date',
        };
      case 'datetime':
        return {
          displayAsRelativeDate: false,
          type: 'datetime',
        };
      case 'select':
        return {
          options: config.options || [],
          type: 'select',
        };
      case 'multiselect':
        return {
          options: config.options || [],
          type: 'multiselect',
        };
      default:
        return {
          type: fieldType.toLowerCase(),
        };
    }
  };

  const getFieldMetadataType = (type: string) => {
    switch (type.toLowerCase()) {
      case 'text':
        return FieldMetadataType.TEXT;
      case 'number':
        return FieldMetadataType.NUMBER;
      case 'boolean':
        return FieldMetadataType.BOOLEAN;
      case 'date':
        return FieldMetadataType.DATE;
      case 'datetime':
        return FieldMetadataType.DATE_TIME;
      case 'select':
        return FieldMetadataType.SELECT;
      case 'multiselect':
        return FieldMetadataType.MULTI_SELECT;
      case 'currency':
        return FieldMetadataType.CURRENCY;
      case 'email':
        return FieldMetadataType.EMAILS;
      case 'phone':
        return FieldMetadataType.PHONES;
      case 'url':
        return FieldMetadataType.LINKS;
      case 'rating':
        return FieldMetadataType.RATING;
      default:
        return FieldMetadataType.TEXT;
    }
  };

  const prepareFieldInput = (config: FieldConfig, fieldType: string) => {
    const settings = getFieldSettings(fieldType, config);
    const isSelectType = fieldType.toLowerCase() === 'select' || fieldType.toLowerCase() === 'multiselect';

    let options;
    if (isSelectType && Array.isArray(settings.options)) {
      const COLORS = ['sky', 'green', 'turquoise', 'yellow', 'red', 'purple', 'blue', 'orange'];
      options = settings.options.map((opt: any, idx: number) => ({
        id: opt.id || (typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${idx}`),
        label: opt.label,
        value: (opt.value || opt.label || `OPTION_${idx + 1}`).toUpperCase().replace(/\s+/g, '_'),
        color: opt.color || COLORS[idx % COLORS.length],
        position: idx,
      }));
    }

    const finalFieldName = config.syncLabelWithName && config.label
      ? generateFieldName(config.label)
      : config.name;

    return {
      description: config.description || '',
      icon: config.icon || 'IconDatabase',
      label: config.label,
      name: finalFieldName,
      isLabelSyncedWithName: config.syncLabelWithName,
      objectMetadataId,
      type: getFieldMetadataType(fieldType),
      defaultValue: config.defaultValue ? `'${config.defaultValue}'` : undefined,
      ...(isSelectType && options ? { options } : {}),
    };
  };

  const validateAndSave = async (onSave: (fieldInput: any) => Promise<void>) => {
    setHasAttemptedSave(true);

    if (!fieldType) {
      toast.error('Field type is missing');
      return;
    }

    if (!objectMetadataId) {
      toast.error('Object metadata not found');
      return;
    }

    const validationErrors = validateFieldConfig(config, fieldType);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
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
