import { SelectScrollCountry } from '@/components/selects-scroll/select-scroll-country';
import { useFormFieldsProvider } from '@/contexts/form-fields-provider';
import { addressSchema as addressFieldDefaultValueSchema } from '@/utils/fields/guards/is-field-address-value';
import { applySimpleQuotesToString } from '@/utils/string/applySimpleQuotesToString';
import { stripSimpleQuotesFromString } from '@/utils/string/stripSimpleQuotesFromString';
import { IconMap } from '@tabler/icons-react';
import { z } from 'zod';
import SelectorDefaultBox from '../../default/selector-default-box';

type SettingsDataModelFieldAddressFormProps = {
  disabled?: boolean;
  defaultCountry?: string;
};

// eslint-disable-next-line react-refresh/only-export-components
export const settingsDataModelFieldAddressFormSchema = z.object({
  defaultValue: addressFieldDefaultValueSchema,
});

export type SettingsDataModelFieldTextFormValues = z.infer<
  typeof settingsDataModelFieldAddressFormSchema
>;

export const SettingsDataModelFieldAddressForm = ({
  disabled,
}: SettingsDataModelFieldAddressFormProps) => {
  const { formik } = useFormFieldsProvider();
  return (
    <SelectorDefaultBox
      icon={<IconMap size={19} className="text-666666 -rotate-3" />}
      title="Default Country"
      description="The default country for new addresses"
    >
      <SelectScrollCountry
        disabled={disabled}
        selected={stripSimpleQuotesFromString(
          formik?.values?.defaultValue?.addressCountry,
        )}
        classWapper="w-[150px]"
        name="defaultValue.addressCountry"
        onChangeSelected={(selected) => {
          formik?.setFieldValue(
            'defaultValue.addressCountry',
            applySimpleQuotesToString(selected as string),
          );
        }}
      />
    </SelectorDefaultBox>
  );
};
