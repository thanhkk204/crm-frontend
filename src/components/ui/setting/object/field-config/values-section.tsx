'use client';

import type { FieldConfig } from '@/types/fields/fields-config';
import type { ValidationErrors } from '@/utils/validations/validation';
import { AddressFieldConfig } from './field-types/AddressFieldConfig';
import { BooleanFieldConfig } from './field-types/BooleanFieldConfig';
import { CurrencyFieldConfig } from './field-types/CurrencyFieldConfig';
import { DateTimeFieldConfig } from './field-types/DateTimeFieldConfig';
import { DefaultFieldConfig } from './field-types/DefaultFieldConfig';
import { NumberFieldConfig } from './field-types/NumberFieldConfig';
import { PhonesFieldConfig } from './field-types/PhonesFieldConfig';
import { RelationFieldConfig } from './field-types/RelationFieldConfig';
import { SelectFieldConfig } from './field-types/SelectFieldConfig';
import { TextFieldConfig } from './field-types/TextFieldConfig';

type ValuesSectionProps = {
  config: FieldConfig;
  setConfig: (config: FieldConfig) => void;
  fieldType: string;
  errors: ValidationErrors;
};

export function ValuesSection({
  config,
  setConfig,
  fieldType,
  errors,
}: ValuesSectionProps) {
  const renderFieldSpecificConfig = () => {
    switch (fieldType) {
      case 'BOOLEAN':
      case 'boolean':
        return (
          <BooleanFieldConfig
            config={config}
            setConfig={setConfig}
            errors={errors}
          />
        );

      case 'TEXT':
        return (
          <TextFieldConfig
            config={config}
            setConfig={setConfig}
            errors={errors}
          />
        );

      case 'NUMBER':
        return (
          <NumberFieldConfig
            config={config}
            setConfig={setConfig}
            errors={errors}
          />
        );

      case 'CURRENCY':
        return (
          <CurrencyFieldConfig
            config={config}
            setConfig={setConfig}
            errors={errors}
          />
        );

      case 'DATE':
      case 'DATE_TIME':
      case 'date':
      case 'datetime':
        return (
          <DateTimeFieldConfig
            config={config}
            setConfig={setConfig}
            fieldType={fieldType}
            errors={errors}
          />
        );

      case 'SELECT':
      case 'MULTI_SELECT':
        return (
          <SelectFieldConfig
            config={config}
            setConfig={setConfig}
            errors={errors}
          />
        );

      case 'RELATION':
        return (
          <RelationFieldConfig
            config={config}
            setConfig={setConfig}
            errors={errors}
          />
        );

      case 'ADDRESS':
        return <AddressFieldConfig config={config} setConfig={setConfig} />;

      case 'PHONES':
        return (
          <PhonesFieldConfig
            config={config}
            setConfig={setConfig}
            errors={errors}
          />
        );

      default:
        return (
          <DefaultFieldConfig
            config={config}
            fieldType={fieldType}
            errors={errors}
          />
        );
    }
  };
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-medium">Values</h3>
        <p className="text-sm text-muted-foreground">
          The values of this field
        </p>
      </div>

      {renderFieldSpecificConfig()}
    </div>
  );
}
