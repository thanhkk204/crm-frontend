import type { FieldConfig } from '@/types/fields/fields-config';
import { SelectScrollCountry } from '@/components/selects-scroll/select-scroll-country';
import { Label } from '@/components/shadcn-ui/label';

type AddressFieldConfigProps = {
  config: FieldConfig;
  setConfig: (config: FieldConfig) => void;
};

export function AddressFieldConfig({
  config,
  setConfig,
}: AddressFieldConfigProps) {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label>Default Country</Label>
        <p className="text-sm text-muted-foreground">
          Select the default country for new addresses
        </p>
        <SelectScrollCountry
          selected={config.defaultCountry || ''}
          name="defaultCountry"
          onChangeSelected={(selected) => {
            setConfig({ ...config, defaultCountry: selected as string });
          }}
          classWapper="w-[200px]"
          placeholder="No country"
        />
      </div>
    </div>
  );
}
