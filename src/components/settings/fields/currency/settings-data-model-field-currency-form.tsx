import type { FieldMetadataItem } from '@/types/graphql';
import type { settingsDataModelFieldCurrencyFormSchema } from '@/validations/settings-data-model-field-currency-form-schema';
import type { z } from 'zod';
import { SelectField } from '@/components/custom-fields/select-field';
import { SelectorWithIcon } from '@/components/ui/selector';
import { SETTINGS_FIELD_CURRENCY_CODES } from '@/constants/settings-field-currency-codes';
import { applySimpleQuotesToString } from '@/utils/string/applySimpleQuotesToString';
import { IconCurrencyDollar } from '@tabler/icons-react';
import SelectorDefaultBox from '../../default/selector-default-box';

export type SettingsDataModelFieldCurrencyFormValues = z.infer<
  typeof settingsDataModelFieldCurrencyFormSchema
>;

type SettingsDataModelFieldCurrencyFormProps = {
  disabled?: boolean;
  fieldMetadataItem?: Pick<FieldMetadataItem, 'defaultValue'>;
};

const OPTIONS = Object.entries(SETTINGS_FIELD_CURRENCY_CODES).map(
  ([value, { label, Icon }]) => ({
    label,
    value: applySimpleQuotesToString(value),
    Icon,
  }),
);

export const SettingsDataModelFieldCurrencyForm = (obj: SettingsDataModelFieldCurrencyFormProps) => {
  console.warn('🚀 ~ SettingsDataModelFieldCurrencyForm ~ obj:', obj);
  return (
    <SelectorDefaultBox
      icon={<IconCurrencyDollar size={19} className="text-666666" />}
      title="Default Value"
      description="Choose the default currency that will apply"
    >
      <SelectField
        selected="'VND'"
        classWapper="w-[150px]"
        options={OPTIONS}
        name="curreny"
        placeholder="Select"
        renderValue={(item) => {
          const Icon = (item as any)?.Icon;
          return <SelectorWithIcon className="text-333333" title={item?.label} icon={<>{Icon && <Icon size={16} />}</>} />;
        }}
      />
    </SelectorDefaultBox>
  );
};
