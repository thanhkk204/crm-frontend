import type { SelectScrollBaseProps } from '@/types/default';
import { SETTINGS_FIELD_CURRENCY_CODES } from '@/constants/settings-field-currency-codes';
import { applySimpleQuotesToString } from '@/utils/string/applySimpleQuotesToString';
import { SelectField } from '../custom-fields/select-field';
import RenderWithIcon from '../custom-fields/select-field/render-with-icon';

const OPTIONS = Object.entries(SETTINGS_FIELD_CURRENCY_CODES).map(
  ([value, { label, Icon }]) => ({
    label,
    value: applySimpleQuotesToString(value),
    Icon,
  }),
);

export const SelectScrollCurrency = <T extends boolean>({
  name,
  label,
  placeholder,
  ...props
}: SelectScrollBaseProps<T>) => {
  return (
    <SelectField
      options={OPTIONS}
      name={name}
      placeholder={placeholder}
      label={label}
      renderValue={RenderWithIcon as any}
      renderItem={RenderWithIcon}
      {...props}
    />
  );
};
