'use client';

import type { ObjectMetadataItem } from '@/types/graphql';
import type { RecordGqlNode } from '@/types/graphql/record/RecordGqlNode';
import { useFormik } from 'formik';
import { useState } from 'react';
import CheckboxField from '@/components/custom-fields/control-field/checkbox-field';
import DatePickerV2Field from '@/components/custom-fields/date-picker-field/date-picker-v2-field';
import { SelectField } from '@/components/custom-fields/select-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import TextAreaField from '@/components/custom-fields/text-field/textarea-field';
import { Button } from '@/components/shadcn-ui/button';

type RecordEditFormProps = {
  objectMetadataItem: ObjectMetadataItem;
  recordData: RecordGqlNode;
  onSave: (updatedData: Record<string, any>) => void;
  onCancel: () => void;
};

type FormValues = {
  [key: string]: any;
};

export function RecordEditForm({
  objectMetadataItem,
  recordData,
  onSave,
  onCancel,
}: RecordEditFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Get all active, non-system fields
  const editableFields = objectMetadataItem.fields.filter(
    field => field.isActive && !field.isSystem && field.name !== 'id',
  );

  // Initialize form values based on current record data and field types
  const getInitialValues = (): FormValues => {
    const initialValues: FormValues = {};

    editableFields.forEach((field) => {
      const currentValue = recordData[field.name];

      switch (field.type) {
        case 'BOOLEAN':
          initialValues[field.name]
            = currentValue === true
              || currentValue === 'true'
              || currentValue === 'Yes';
          break;

        case 'CURRENCY':
          if (typeof currentValue === 'object' && currentValue !== null) {
            initialValues[field.name] = {
              amount: currentValue.amountMicros
                ? currentValue.amountMicros / 1000000
                : 0,
              currency: currentValue.currencyCode || 'USD',
            };
          } else {
            initialValues[field.name] = { amount: 0, currency: 'USD' };
          }
          break;

        case 'DATE':
        case 'DATE_TIME':
          try {
            initialValues[field.name] = currentValue
              ? new Date(currentValue)
              : null;
          } catch {
            initialValues[field.name] = null;
          }
          break;

        case 'EMAILS':
          if (typeof currentValue === 'object' && currentValue !== null) {
            initialValues[field.name] = currentValue.primaryEmail || '';
          } else {
            initialValues[field.name] = currentValue || '';
          }
          break;

        case 'PHONES':
          if (typeof currentValue === 'object' && currentValue !== null) {
            initialValues[field.name] = currentValue.primaryPhoneNumber || '';
          } else {
            initialValues[field.name] = currentValue || '';
          }
          break;

        case 'FULL_NAME':
          if (typeof currentValue === 'object' && currentValue !== null) {
            initialValues[field.name] = {
              firstName: currentValue.firstName || '',
              lastName: currentValue.lastName || '',
            };
          } else {
            initialValues[field.name] = { firstName: '', lastName: '' };
          }
          break;

        case 'ADDRESS':
          if (typeof currentValue === 'object' && currentValue !== null) {
            initialValues[field.name] = {
              street1: currentValue.addressStreet1 || '',
              street2: currentValue.addressStreet2 || '',
              city: currentValue.addressCity || '',
              state: currentValue.addressState || '',
              postcode: currentValue.addressPostcode || '',
              country: currentValue.addressCountry || '',
            };
          } else {
            initialValues[field.name] = {
              street1: '',
              street2: '',
              city: '',
              state: '',
              postcode: '',
              country: '',
            };
          }
          break;

        case 'SELECT':
          initialValues[field.name] = currentValue || '';
          break;

        case 'MULTI_SELECT':
          initialValues[field.name] = Array.isArray(currentValue)
            ? currentValue
            : [];
          break;

        case 'NUMBER':
        case 'NUMERIC':
          initialValues[field.name] = currentValue || 0;
          break;

        case 'TEXT':
        case 'RICH_TEXT':
        case 'RICH_TEXT_V2':
        case 'UUID':
        default:
          initialValues[field.name] = currentValue || '';
          break;
      }
    });

    return initialValues;
  };

  const formik = useFormik<FormValues>({
    initialValues: getInitialValues(),
    onSubmit: async (values) => {
      setIsSubmitting(true);
      try {
        // Process values based on field types before saving
        const processedValues: Record<string, any> = {};

        editableFields.forEach((field) => {
          const value = values[field.name];

          switch (field.type) {
            case 'CURRENCY':
              if (typeof value === 'object' && value !== null) {
                processedValues[field.name] = {
                  amountMicros: Math.round(value.amount * 1000000),
                  currencyCode: value.currency,
                };
              }
              break;

            case 'EMAILS':
              if (typeof value === 'string') {
                processedValues[field.name] = {
                  primaryEmail: value,
                  additionalEmails:
                    recordData[field.name]?.additionalEmails || [],
                };
              }
              break;

            case 'PHONES':
              if (typeof value === 'string') {
                processedValues[field.name] = {
                  primaryPhoneNumber: value,
                  primaryPhoneCountryCode:
                    recordData[field.name]?.primaryPhoneCountryCode || '+84',
                  primaryPhoneCallingCode:
                    recordData[field.name]?.primaryPhoneCallingCode || '+84',
                  additionalPhones:
                    recordData[field.name]?.additionalPhones || [],
                };
              }
              break;

            case 'FULL_NAME':
              if (typeof value === 'object' && value !== null) {
                processedValues[field.name] = {
                  firstName: value.firstName,
                  lastName: value.lastName,
                };
              }
              break;

            case 'ADDRESS':
              if (typeof value === 'object' && value !== null) {
                processedValues[field.name] = {
                  addressStreet1: value.street1,
                  addressStreet2: value.street2,
                  addressCity: value.city,
                  addressState: value.state,
                  addressPostcode: value.postcode,
                  addressCountry: value.country,
                };
              }
              break;

            default:
              processedValues[field.name] = value;
              break;
          }
        });

        await onSave(processedValues);
      } catch (error) {
        console.error('Error saving record:', error);
      } finally {
        setIsSubmitting(false);
      }
    },
  });

  const renderFieldInput = (field: any) => {
    const value = formik.values[field.name];

    switch (field.type) {
      case 'BOOLEAN':
        return (
          <CheckboxField
            key={field.name}
            name={field.name}
            label={field.label}
            formik={formik}
            value={value}
            required={!field.isNullable}
          />
        );

      case 'CURRENCY':
        return (
          <div key={field.name} className="space-y-2">
            <label className="text-sm font-medium text-gray-700">
              {field.label}
              {!field.isNullable && (
                <span className="text-red-500 ml-1">*</span>
              )}
            </label>
            <div className="grid grid-cols-2 gap-2">
              <InputField
                name={`${field.name}.amount`}
                label="Amount"
                type="number"
                step="0.01"
                formik={formik}
                placeholder="0.00"
                required={!field.isNullable}
              />
              <SelectField
                options={[
                  { label: 'VND', value: 'VND' },
                  { label: 'USD', value: 'USD' },
                  { label: 'EUR', value: 'EUR' },
                  { label: 'GBP', value: 'GBP' },
                  { label: 'JPY', value: 'JPY' },
                ]}
                selected={value?.currency}
                onChangeSelected={currency =>
                  formik.setFieldValue(`${field.name}.currency`, currency)}
                placeholder="Currency"
              />
            </div>
          </div>
        );

      case 'DATE':
      case 'DATE_TIME':
        return (
          <div key={field.name}>
            <DatePickerV2Field
              label={field.label}
              selected={value}
              onSelect={date => formik.setFieldValue(field.name, date)}
              placeholder="Chọn ngày"
              hiddenTime={field.type === 'DATE'}
              required={!field.isNullable}
            />
          </div>
        );

      case 'EMAILS':
        return (
          <InputField
            key={field.name}
            name={field.name}
            label={field.label}
            type="email"
            formik={formik}
            placeholder="example@email.com"
            required={!field.isNullable}
          />
        );

      case 'PHONES':
        return (
          <InputField
            key={field.name}
            name={field.name}
            label={field.label}
            type="tel"
            formik={formik}
            placeholder="+84 xxx xxx xxx"
            required={!field.isNullable}
          />
        );

      case 'FULL_NAME':
        return (
          <div key={field.name} className="space-y-2">
            <label className="text-sm font-medium text-gray-700">
              {field.label}
              {!field.isNullable && (
                <span className="text-red-500 ml-1">*</span>
              )}
            </label>
            <div className="grid grid-cols-2 gap-2">
              <InputField
                name={`${field.name}.firstName`}
                label="Tên"
                formik={formik}
                placeholder="Nhập tên"
                required={!field.isNullable}
              />
              <InputField
                name={`${field.name}.lastName`}
                label="Họ"
                formik={formik}
                placeholder="Nhập họ"
                required={!field.isNullable}
              />
            </div>
          </div>
        );

      case 'ADDRESS':
        return (
          <div key={field.name} className="space-y-2">
            <label className="text-sm font-medium text-gray-700">
              {field.label}
              {!field.isNullable && (
                <span className="text-red-500 ml-1">*</span>
              )}
            </label>
            <div className="space-y-2">
              <InputField
                name={`${field.name}.street1`}
                label="Địa chỉ 1"
                formik={formik}
                placeholder="Số nhà, tên đường"
                required={!field.isNullable}
              />
              <InputField
                name={`${field.name}.street2`}
                label="Địa chỉ 2 (Tùy chọn)"
                formik={formik}
                placeholder="Căn hộ, tòa nhà..."
              />
              <div className="grid grid-cols-2 gap-2">
                <InputField
                  name={`${field.name}.city`}
                  label="Thành phố"
                  formik={formik}
                  placeholder="Thành phố"
                />
                <InputField
                  name={`${field.name}.state`}
                  label="Tỉnh/Bang"
                  formik={formik}
                  placeholder="Tỉnh/Bang"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <InputField
                  name={`${field.name}.postcode`}
                  label="Mã bưu điện"
                  formik={formik}
                  placeholder="Mã ZIP"
                />
                <InputField
                  name={`${field.name}.country`}
                  label="Quốc gia"
                  formik={formik}
                  placeholder="Việt Nam"
                />
              </div>
            </div>
          </div>
        );

      case 'SELECT': {
        // Get options from field metadata
        const selectOptions
          = field.options?.map((option: any) => ({
            label: option.label,
            value: option.value,
          })) || [];

        return (
          <div key={field.name}>
            <label className="text-sm font-medium text-gray-700 block mb-1">
              {field.label}
              {!field.isNullable && (
                <span className="text-red-500 ml-1">*</span>
              )}
            </label>
            <SelectField
              options={selectOptions}
              selected={value}
              onChangeSelected={selected =>
                formik.setFieldValue(field.name, selected)}
              placeholder="Chọn tùy chọn"
            />
          </div>
        );
      }

      case 'MULTI_SELECT': {
        // Get options from field metadata
        const multiSelectOptions
          = field.options?.map((option: any) => ({
            label: option.label,
            value: option.value,
          })) || [];

        return (
          <div key={field.name}>
            <label className="text-sm font-medium text-gray-700 block mb-1">
              {field.label}
              {!field.isNullable && (
                <span className="text-red-500 ml-1">*</span>
              )}
            </label>
            <SelectField
              options={multiSelectOptions}
              selected={value}
              onChangeSelected={selected =>
                formik.setFieldValue(field.name, selected)}
              placeholder="Chọn nhiều tùy chọn"
              isMulti={true}
            />
          </div>
        );
      }

      case 'NUMBER':
      case 'NUMERIC':
        return (
          <InputField
            key={field.name}
            name={field.name}
            label={field.label}
            type="number"
            formik={formik}
            placeholder="Nhập số"
            required={!field.isNullable}
          />
        );

      case 'TEXT':
      case 'RICH_TEXT':
      case 'RICH_TEXT_V2':
        return (
          <TextAreaField
            key={field.name}
            name={field.name}
            label={field.label}
            formik={formik}
            placeholder="Nhập nội dung"
            rows={3}
            required={!field.isNullable}
          />
        );

      case 'UUID':
        return (
          <InputField
            key={field.name}
            name={field.name}
            label={field.label}
            formik={formik}
            placeholder="UUID"
            required={!field.isNullable}
            disabled={true} // UUID fields are typically not editable
          />
        );

      default:
        return (
          <InputField
            key={field.name}
            name={field.name}
            label={field.label}
            formik={formik}
            placeholder="Nhập giá trị"
            required={!field.isNullable}
          />
        );
    }
  };

  return (
    <form onSubmit={formik.handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <div className="border-b pb-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Chỉnh sửa
            {' '}
            {objectMetadataItem.labelSingular || 'Record'}
          </h3>
          <p className="text-sm text-gray-600">
            ID:
            {' '}
            <span className="font-mono text-xs">{recordData.id}</span>
          </p>
        </div>

        <div className="space-y-4 max-h-96 overflow-y-auto">
          {editableFields.map(field => renderFieldInput(field))}
        </div>

        <div className="border-t pt-4">
          <h4 className="text-sm font-medium text-gray-700 mb-2">
            Dữ liệu gốc:
          </h4>
          <div className="bg-gray-50 rounded-md p-3 max-h-32 overflow-y-auto">
            <pre className="text-xs text-gray-600 whitespace-pre-wrap">
              {JSON.stringify(recordData, null, 2)}
            </pre>
          </div>
        </div>
      </div>

      <div className="flex gap-3 pt-4 border-t">
        <Button type="submit" disabled={isSubmitting} className="flex-1">
          {isSubmitting ? 'Đang lưu...' : 'Lưu thay đổi'}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isSubmitting}
          className="flex-1"
        >
          Hủy
        </Button>
      </div>
    </form>
  );
}
