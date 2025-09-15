import type { FieldPhonesValue } from '@/types/fieldDataTypes';
import type { FieldMetadataItem } from '@/types/graphql';
import type { CountryCode } from 'libphonenumber-js';
import { FieldMetadataType } from '@/generated/graphql';
import { stripSimpleQuotesFromString } from '@/utils/string/stripSimpleQuotesFromString';
import { getCountries, getCountryCallingCode } from 'libphonenumber-js';
import { getSettingsFieldTypeConfig } from './get-settings-field-type-config';

export const DEFAULT_PHONE_CALLING_CODE = '1';

const isStrCountryCodeGuard = (str: string): str is CountryCode => {
  return getCountries().includes(str as CountryCode);
};

export const countryCodeToCallingCode = (countryCode: string): string => {
  if (!countryCode || !isStrCountryCodeGuard(countryCode)) {
    return `+${DEFAULT_PHONE_CALLING_CODE}`;
  }

  const callingCode = getCountryCallingCode(countryCode);

  return callingCode ? `+${callingCode}` : `+${DEFAULT_PHONE_CALLING_CODE}`;
};

export const getPhonesFieldPreviewValue = ({
  fieldMetadataItem,
}: {
  fieldMetadataItem: Pick<
    FieldMetadataItem,
    'defaultValue' | 'options' | 'type'
  >;
}): FieldPhonesValue | null => {
  if (fieldMetadataItem.type !== FieldMetadataType.PHONES) {
    return null;
  }

  const phonesFieldTypeConfig = getSettingsFieldTypeConfig(
    FieldMetadataType.PHONES,
  );

  const placeholderDefaultValue = phonesFieldTypeConfig.exampleValue;
  const primaryPhoneCountryCode
    = fieldMetadataItem.defaultValue?.primaryPhoneCountryCode
      && fieldMetadataItem.defaultValue.primaryPhoneCountryCode !== ''
      ? stripSimpleQuotesFromString(
          fieldMetadataItem.defaultValue?.primaryPhoneCountryCode,
        )
      : null;
  const primaryPhoneCallingCode
    = fieldMetadataItem.defaultValue?.primaryPhoneCallingCode
      && fieldMetadataItem.defaultValue.primaryPhoneCallingCode !== ''
      ? stripSimpleQuotesFromString(
          fieldMetadataItem.defaultValue?.primaryPhoneCallingCode,
        )
      : null;
  return {
    ...placeholderDefaultValue,
    primaryPhoneCountryCode,
    primaryPhoneCallingCode,
  };
};
