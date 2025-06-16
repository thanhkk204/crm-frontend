import type { settingsDataModelFieldCurrencyFormSchema } from '@/validations/settings-data-model-field-currency-form-schema';
import type { z } from 'zod';
import { SelectField } from '@/components/custom-fields/select-field';
import RenderWithIcon from '@/components/custom-fields/select-field/render-with-icon';
import { SETTINGS_FIELD_CURRENCY_CODES } from '@/constants/settings-field-currency-codes';
import { useFormFieldsProvider } from '@/contexts/form-fields-provider';
import { applySimpleQuotesToString } from '@/utils/string/applySimpleQuotesToString';
import { stripSimpleQuotesFromString } from '@/utils/string/stripSimpleQuotesFromString';
import { IconCurrencyDollar } from '@tabler/icons-react';
import SelectorDefaultBox from '../../default/selector-default-box';

export type SettingsDataModelFieldCurrencyFormValues = z.infer<
  typeof settingsDataModelFieldCurrencyFormSchema
>;

type SettingsDataModelFieldCurrencyFormProps = {
  disabled?: boolean;
};

const OPTIONS = Object.entries(SETTINGS_FIELD_CURRENCY_CODES).map(
  ([value, { label, Icon }]) => ({
    label,
    value: applySimpleQuotesToString(value),
    Icon,
  }),
);

export const SettingsDataModelFieldCurrencyForm = ({ disabled }: SettingsDataModelFieldCurrencyFormProps) => {
  const { formik } = useFormFieldsProvider();
  return (
    <SelectorDefaultBox
      icon={<IconCurrencyDollar size={19} className="text-666666" />}
      title="Default Value"
      description="Choose the default currency that will apply"
    >
      <SelectField
        disabled={disabled}
        selected={stripSimpleQuotesFromString(formik?.values?.defaultValue?.currencyCode)}
        classWapper="w-[150px]"
        options={OPTIONS}
        name="defaultValue.currencyCode"
        placeholder="Select"
        renderValue={RenderWithIcon as any}
        renderItem={RenderWithIcon}
        onChangeSelected={(selected) => {
          formik?.setFieldValue('defaultValue.currencyCode', applySimpleQuotesToString(selected as string));
        }}
      />
    </SelectorDefaultBox>
  );
};
