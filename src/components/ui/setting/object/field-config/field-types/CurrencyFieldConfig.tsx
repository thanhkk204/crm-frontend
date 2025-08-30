import type { FieldConfig } from '@/types/fields/fields-config';
import type { ValidationErrors } from '@/utils/validations/validation';
import { SelectScrollCurrency } from '@/components/selects-scroll/select-scroll-currency';
import { Label } from '@/components/shadcn-ui/label';
import { applySimpleQuotesToString } from '@/utils/string/applySimpleQuotesToString';
import { stripSimpleQuotesFromString } from '@/utils/string/stripSimpleQuotesFromString';

type CurrencyFieldConfigProps = {
  config: FieldConfig;
  setConfig: (config: FieldConfig) => void;
  errors: ValidationErrors;
};

export function CurrencyFieldConfig({
  config,
  setConfig,
  errors: _errors,
}: CurrencyFieldConfigProps) {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="currency">Currency</Label>
        <SelectScrollCurrency
          name="currency"
          label=""
          placeholder="Select currency"
          selected={stripSimpleQuotesFromString(config.currency || '\'USD\'')}
          onChangeSelected={(value) => {
            setConfig({
              ...config,
              currency: applySimpleQuotesToString(String(value)),
            });
          }}
        />
      </div>
    </div>
  );
}
