'use client';

import type { ReactNode } from 'react';
import { useFormik } from 'formik';
import { useState } from 'react';
import CheckboxField from '@/components/custom-fields/control-field/checkbox-field';
import DatePickerV2Field from '@/components/custom-fields/date-picker-field/date-picker-v2-field';
import { SelectField } from '@/components/custom-fields/select-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import TextAreaField from '@/components/custom-fields/text-field/textarea-field';
import { Button } from '@/components/shadcn-ui/button';

type FieldEditFormProps = {
  fieldName: string;
  fieldType: string;
  currentValue: any;
  columnKey: string;
  rowData: any;
  onSave: (newValue: any) => void;
  onCancel: () => void;
};

type FormValues = {
  [key: string]: any;
};

export function FieldEditForm({
  fieldName,
  fieldType,
  currentValue,
  columnKey,
  rowData,
  onSave,
  onCancel,
}: FieldEditFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Initialize form values based on field type
  const getInitialValue = () => {
    switch (fieldType) {
      case 'BOOLEAN':
        return (
          currentValue === true
          || currentValue === 'true'
          || currentValue === 'Yes'
        );
      case 'CURRENCY':
        if (typeof currentValue === 'object' && currentValue !== null) {
          return {
            amount: currentValue.amountMicros
              ? currentValue.amountMicros / 1000000
              : 0,
            currency: currentValue.currencyCode || 'USD',
          };
        }
        return { amount: 0, currency: 'USD' };
      case 'DATE':
      case 'DATE_TIME':
        try {
          return currentValue ? new Date(currentValue) : new Date();
        } catch {
          return new Date();
        }
      case 'EMAILS':
        if (typeof currentValue === 'object' && currentValue !== null) {
          return currentValue.primaryEmail || '';
        }
        return currentValue || '';
      case 'PHONES':
        if (typeof currentValue === 'object' && currentValue !== null) {
          return currentValue.primaryPhoneNumber || '';
        }
        return currentValue || '';
      case 'FULL_NAME':
        if (typeof currentValue === 'object' && currentValue !== null) {
          return {
            firstName: currentValue.firstName || '',
            lastName: currentValue.lastName || '',
          };
        }
        return { firstName: '', lastName: '' };
      case 'ADDRESS':
        if (typeof currentValue === 'object' && currentValue !== null) {
          return {
            street1: currentValue.addressStreet1 || '',
            street2: currentValue.addressStreet2 || '',
            city: currentValue.addressCity || '',
            state: currentValue.addressState || '',
            postcode: currentValue.addressPostcode || '',
            country: currentValue.addressCountry || '',
          };
        }
        return {
          street1: '',
          street2: '',
          city: '',
          state: '',
          postcode: '',
          country: '',
        };
      default:
        return currentValue || '';
    }
  };

  const formik = useFormik<FormValues>({
    initialValues: {
      [columnKey]: getInitialValue(),
    },
    onSubmit: async (values) => {
      setIsSubmitting(true);
      try {
        let processedValue = values[columnKey];

        // Process value based on field type before saving
        switch (fieldType) {
          case 'CURRENCY':
            processedValue = {
              amountMicros: Math.round(processedValue.amount * 1000000),
              currencyCode: processedValue.currency,
            };
            break;
          case 'EMAILS':
            processedValue = {
              primaryEmail: processedValue,
              additionalEmails: currentValue?.additionalEmails || [],
            };
            break;
          case 'PHONES':
            processedValue = {
              primaryPhoneNumber: processedValue,
              primaryPhoneCountryCode:
                currentValue?.primaryPhoneCountryCode || '+1',
              primaryPhoneCallingCode:
                currentValue?.primaryPhoneCallingCode || '+1',
              additionalPhones: currentValue?.additionalPhones || [],
            };
            break;
          case 'FULL_NAME':
            processedValue = {
              firstName: processedValue.firstName,
              lastName: processedValue.lastName,
            };
            break;
          case 'ADDRESS':
            processedValue = {
              addressStreet1: processedValue.street1,
              addressStreet2: processedValue.street2,
              addressCity: processedValue.city,
              addressState: processedValue.state,
              addressPostcode: processedValue.postcode,
              addressCountry: processedValue.country,
            };
            break;
        }

        await onSave(processedValue);
      } catch (error) {
        console.error('Error saving field:', error);
      } finally {
        setIsSubmitting(false);
      }
    },
  });

  const renderFieldInput = (): ReactNode => {
    const value = formik.values[columnKey];

    switch (fieldType) {
      case 'BOOLEAN':
        return (
          <CheckboxField
            name={columnKey}
            label={`${fieldName} Value`}
            formik={formik}
            value={value}
          />
        );

      case 'CURRENCY':
        return (
          <div className="space-y-4">
            <InputField
              name={`${columnKey}.amount`}
              label="Amount"
              type="number"
              step="0.01"
              formik={formik}
              placeholder="Enter amount"
            />
            <SelectField
              options={[
                { label: 'USD', value: 'USD' },
                { label: 'EUR', value: 'EUR' },
                { label: 'GBP', value: 'GBP' },
                { label: 'JPY', value: 'JPY' },
                { label: 'VND', value: 'VND' },
              ]}
              selected={value.currency}
              onChangeSelected={currency =>
                formik.setFieldValue(`${columnKey}.currency`, currency)}
              placeholder="Select currency"
            />
          </div>
        );

      case 'DATE':
      case 'DATE_TIME':
        return (
          <DatePickerV2Field
            label={`${fieldName} Date`}
            selected={value}
            onSelect={date => formik.setFieldValue(columnKey, date)}
            placeholder="Select date"
            hiddenTime={fieldType === 'DATE'}
          />
        );

      case 'EMAILS':
        return (
          <InputField
            name={columnKey}
            label={`${fieldName} Email`}
            type="email"
            formik={formik}
            placeholder="Enter email address"
          />
        );

      case 'PHONES':
        return (
          <InputField
            name={columnKey}
            label={`${fieldName} Phone`}
            type="tel"
            formik={formik}
            placeholder="Enter phone number"
          />
        );

      case 'FULL_NAME':
        return (
          <div className="space-y-4">
            <InputField
              name={`${columnKey}.firstName`}
              label="First Name"
              formik={formik}
              placeholder="Enter first name"
            />
            <InputField
              name={`${columnKey}.lastName`}
              label="Last Name"
              formik={formik}
              placeholder="Enter last name"
            />
          </div>
        );

      case 'ADDRESS':
        return (
          <div className="space-y-4">
            <InputField
              name={`${columnKey}.street1`}
              label="Street Address 1"
              formik={formik}
              placeholder="Enter street address"
            />
            <InputField
              name={`${columnKey}.street2`}
              label="Street Address 2 (Optional)"
              formik={formik}
              placeholder="Apartment, suite, etc."
            />
            <div className="grid grid-cols-2 gap-4">
              <InputField
                name={`${columnKey}.city`}
                label="City"
                formik={formik}
                placeholder="Enter city"
              />
              <InputField
                name={`${columnKey}.state`}
                label="State/Province"
                formik={formik}
                placeholder="Enter state"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <InputField
                name={`${columnKey}.postcode`}
                label="Postal Code"
                formik={formik}
                placeholder="Enter postal code"
              />
              <InputField
                name={`${columnKey}.country`}
                label="Country"
                formik={formik}
                placeholder="Enter country"
              />
            </div>
          </div>
        );

      case 'TEXT':
      case 'RICH_TEXT':
      case 'RICH_TEXT_V2':
        return (
          <TextAreaField
            name={columnKey}
            label={`${fieldName} Text`}
            formik={formik}
            placeholder="Enter text content"
            rows={4}
          />
        );

      case 'SELECT':
        // For select fields, you would typically get options from metadata
        // This is a simplified version
        return (
          <SelectField
            options={[
              { label: 'Option 1', value: 'option1' },
              { label: 'Option 2', value: 'option2' },
              { label: 'Option 3', value: 'option3' },
            ]}
            selected={value}
            onChangeSelected={selected =>
              formik.setFieldValue(columnKey, selected)}
            placeholder="Select option"
          />
        );

      default:
        return (
          <InputField
            name={columnKey}
            label={`${fieldName} Value`}
            formik={formik}
            placeholder="Enter value"
          />
        );
    }
  };

  return (
    <form onSubmit={formik.handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <div className="border-b pb-4">
          <h3 className="text-lg font-semibold text-gray-900">Edit Field</h3>
          <p className="text-sm text-gray-600">
            Field:
            {' '}
            <span className="font-medium">{fieldName}</span>
          </p>
          <p className="text-xs text-gray-500">
            Type:
            {' '}
            <span className="font-mono">{fieldType}</span>
          </p>
        </div>

        <div className="space-y-4">{renderFieldInput()}</div>

        <div className="border-t pt-4">
          <h4 className="text-sm font-medium text-gray-700 mb-2">
            Current Value:
          </h4>
          <div className="bg-gray-50 rounded-md p-3">
            <pre className="text-xs text-gray-600 whitespace-pre-wrap">
              {typeof currentValue === 'object'
                ? JSON.stringify(currentValue, null, 2)
                : String(currentValue || 'No value')}
            </pre>
          </div>
        </div>

        <div className="border-t pt-4">
          <h4 className="text-sm font-medium text-gray-700 mb-2">Row Data:</h4>
          <div className="bg-gray-50 rounded-md p-3 max-h-32 overflow-y-auto">
            <pre className="text-xs text-gray-600 whitespace-pre-wrap">
              {JSON.stringify(rowData, null, 2)}
            </pre>
          </div>
        </div>
      </div>

      <div className="flex gap-3 pt-4 border-t">
        <Button type="submit" disabled={isSubmitting} className="flex-1">
          {isSubmitting ? 'Saving...' : 'Save Changes'}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isSubmitting}
          className="flex-1"
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
