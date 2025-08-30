import type { ChangeEvent } from 'react';
import { InputField } from '@/components/custom-fields/text-field/input-field';

type AddressValue = {
  addressStreet1?: string;
  addressStreet2?: string;
  addressCity?: string;
  addressState?: string;
  addressPostcode?: string;
  addressCountry?: string;
  addressLat?: number | null;
  addressLng?: number | null;
};

/**
 * Helper to handle address field changes
 */
export const handleAddressFieldChange = (
  field: { name: string; label: string },
  currentValue: any,
  property: keyof AddressValue,
  value: string,
  onChange: (fieldName: string, newValue: any) => void,
) => {
  const safeCurrentValue
    = typeof currentValue === 'object' && currentValue !== null
      ? currentValue
      : {};

  const updatedValue: AddressValue = {
    addressStreet1: safeCurrentValue.addressStreet1 ?? '',
    addressStreet2: safeCurrentValue.addressStreet2 ?? '',
    addressCity: safeCurrentValue.addressCity ?? '',
    addressState: safeCurrentValue.addressState ?? '',
    addressPostcode: safeCurrentValue.addressPostcode ?? '',
    addressCountry: safeCurrentValue.addressCountry ?? '',
    addressLat: safeCurrentValue.addressLat ?? null,
    addressLng: safeCurrentValue.addressLng ?? null,
    [property]: value,
  };

  onChange(field.name, updatedValue);
};

/**
 * Renders the full address field with multiple inputs
 */
export const renderAddressField = (
  field: { name: string; label: string },
  value: any,
  onChange: (fieldName: string, newValue: any) => void,
) => {
  const safeValue = typeof value === 'object' && value !== null ? value : {};

  return (
    <div className="space-y-2">
      {' '}
      <InputField
        value={safeValue.addressStreet1 ?? ''}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          handleAddressFieldChange(
            field,
            value,
            'addressStreet1',
            e.target.value,
            onChange,
          )}
        label={`${field.label} - Địa chỉ`}
        type="text"
        placeholder="Số nhà, đường..."
      />
      <InputField
        value={safeValue.addressStreet2 ?? ''}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          handleAddressFieldChange(
            field,
            value,
            'addressStreet2',
            e.target.value,
            onChange,
          )}
        label="Địa chỉ dòng 2"
        type="text"
        placeholder="Căn hộ, P.O. box..."
      />
      <InputField
        value={safeValue.addressCity ?? ''}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          handleAddressFieldChange(
            field,
            value,
            'addressCity',
            e.target.value,
            onChange,
          )}
        label="Thành phố"
        type="text"
        placeholder="Thành phố..."
      />
      <div className="flex gap-2">
        <InputField
          value={safeValue.addressState ?? ''}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            handleAddressFieldChange(
              field,
              value,
              'addressState',
              e.target.value,
              onChange,
            )}
          label="Tỉnh/Bang"
          type="text"
          placeholder="Tỉnh/Bang..."
        />

        <InputField
          value={safeValue.addressPostcode ?? ''}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            handleAddressFieldChange(
              field,
              value,
              'addressPostcode',
              e.target.value,
              onChange,
            )}
          label="Mã bưu điện"
          type="text"
          placeholder="Mã bưu điện..."
        />
      </div>
      <InputField
        value={safeValue.addressCountry ?? ''}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          handleAddressFieldChange(
            field,
            value,
            'addressCountry',
            e.target.value,
            onChange,
          )}
        label="Quốc gia"
        type="text"
        placeholder="Quốc gia..."
      />
    </div>
  );
};

/**
 * Renders name field with first name and last name inputs
 */
export const renderNameField = (
  field: { name: string; label: string },
  value: any,
  onChange: (fieldName: string, newValue: any) => void,
) => {
  const safeValue = typeof value === 'object' && value !== null ? value : {};

  return (
    <div className="flex gap-2">
      <InputField
        value={safeValue.firstName ?? ''}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          onChange(field.name, {
            ...safeValue,
            firstName: e.target.value,
            lastName: safeValue.lastName ?? '',
          })}
        label="Họ"
        type="text"
        placeholder="Nhập họ..."
      />

      <InputField
        value={safeValue.lastName ?? ''}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          onChange(field.name, {
            ...safeValue,
            firstName: safeValue.firstName ?? '',
            lastName: e.target.value,
          })}
        label="Tên"
        type="text"
        placeholder="Nhập tên..."
      />
    </div>
  );
};
