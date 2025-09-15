import type { CountryCode } from 'libphonenumber-js';
import { SelectScrollCountry } from '@/components/selects-scroll/select-scroll-country';
import { useFormFieldsProvider } from '@/contexts/form-fields-provider';
import { phonesSchema as phonesFieldDefaultValueSchema } from '@/utils/fields/guards/is-field-phones-value';
import { countryCodeToCallingCode } from '@/utils/fields/preview/get-phones-field-preview-value';
import { applySimpleQuotesToString } from '@/utils/string/applySimpleQuotesToString';
import { stripSimpleQuotesFromString } from '@/utils/string/stripSimpleQuotesFromString';
import { IconMap } from '@tabler/icons-react';
import { z } from 'zod';
import SelectorDefaultBox from '../../default/selector-default-box';

type SettingsDataModelFieldPhonesFormProps = {
  disabled?: boolean;
  defaultCountryCode?: string;
};

// eslint-disable-next-line react-refresh/only-export-components
export const settingsDataModelFieldPhonesFormSchema = z.object({
  defaultValue: phonesFieldDefaultValueSchema,
});

export type SettingsDataModelFieldTextFormValues = z.infer<
  typeof settingsDataModelFieldPhonesFormSchema
>;

export type CountryCodeOrEmpty = CountryCode | '';

export const SettingsDataModelFieldPhonesForm = ({
  disabled,
}: SettingsDataModelFieldPhonesFormProps) => {
  const { formik } = useFormFieldsProvider();
  return (
    <SelectorDefaultBox
      icon={<IconMap size={19} className="text-666666 -rotate-3" />}
      title="Default Country Code"
      description="The default country code for new phone numbers."
    >
      <SelectScrollCountry
        disabled={disabled}
        selected={stripSimpleQuotesFromString(
          formik?.values?.defaultValue?.primaryPhoneCountryCode,
        )}
        onChangeSelected={(seleted) => {
          formik?.setFieldValue(
            'defaultValue.primaryPhoneCountryCode',
            applySimpleQuotesToString(seleted as string),
          );
          formik?.setFieldValue(
            'defaultValue.primaryPhoneCallingCode',
            applySimpleQuotesToString(
              countryCodeToCallingCode(seleted as string),
            ),
          );
        }}
        classWapper="w-[150px]"
      />
    </SelectorDefaultBox>
  );
};
