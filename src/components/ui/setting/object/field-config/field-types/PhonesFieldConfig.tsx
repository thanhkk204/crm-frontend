import type { FieldConfig } from '@/types/fields/fields-config';
import type { ValidationErrors } from '@/utils/validations/validation';
import { SelectScrollCountry } from '@/components/selects-scroll/select-scroll-country';
import { Label } from '@/components/shadcn-ui/label';

type PhonesFieldConfigProps = {
  config: FieldConfig;
  setConfig: (config: FieldConfig) => void;
  errors: ValidationErrors;
};

export function PhonesFieldConfig({
  config,
  setConfig,
}: PhonesFieldConfigProps) {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label>Default Country Code</Label>
        <p className="text-sm text-muted-foreground">
          Select the default country code for new phone numbers
        </p>
        <SelectScrollCountry
          selected={config.defaultCountryCode}
          name="defaultCountryCode"
          onChangeSelected={(selected) => {
            setConfig({ ...config, defaultCountryCode: selected as string });
          }}
          classWapper="w-[200px]"
        />
      </div>
    </div>
  );
}
