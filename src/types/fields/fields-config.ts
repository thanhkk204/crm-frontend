import type React from 'react';

export type FieldOption = {
  label: string;
  value: string;
  color?: string;
};

export type FieldConfig = {
  icon: string;
  label: string;
  name: string;
  description: string;
  syncLabelWithName: boolean;
  isLabelSyncedWithName?: boolean; // Added
  isCustom?: boolean; // Added
  isActive?: boolean; // Added
  isNullable?: boolean; // Added
  // Common properties
  defaultValue?: any;
  required?: boolean;
  placeholder?: string;
  settings?: {
    displayedMaxRows?: number;
    displayFormat?: 'RELATIVE' | 'DEFAULT' | 'CUSTOM';
    customFormat?: string;
  };
  // Text specific
  minLength?: number;
  maxLength?: number;
  // Number specific
  numberType?: 'number' | 'percentage';
  min?: number;
  max?: number;
  step?: number;
  precision?: number;
  // Currency specific
  currency?: string;
  // Date specific
  format?: string;
  timeFormat?: string;
  // Select specific
  options?: FieldOption[];
  allowMultiple?: boolean;
  // Relation specific
  relatedObject?: string;
  displayField?: string;
  relationType?: 'has_many' | 'belongs_to_one';
  // Address specific
  defaultCountry?: string;
  // Phone specific
  allowMultiplePhones?: boolean;
  defaultCountryCode?: string;
};

export type FieldType = {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  category: 'Basic' | 'Advanced' | 'Composite' | 'Complex' | 'Relation';
};
