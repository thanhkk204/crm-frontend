import type { FieldConfig } from '@/types/fields/fields-config';
import type { ValidationErrors } from '@/utils/validations/validation';
import { Label } from '@/components/shadcn-ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/shadcn-ui/select';

type BooleanFieldConfigProps = {
  config: FieldConfig;
  setConfig: (config: FieldConfig) => void;
  errors: ValidationErrors;
};

export function BooleanFieldConfig({
  config,
  setConfig,
  errors,
}: BooleanFieldConfigProps) {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="defaultValue">Default Value</Label>
        <p className="text-sm text-muted-foreground">
          Select the default value for this boolean field
        </p>
        <Select
          value={config.defaultValue?.toString() || 'false'}
          onValueChange={value =>
            setConfig({ ...config, defaultValue: value === 'true' })}
        >
          <SelectTrigger
            className={errors.defaultValue ? 'border-destructive' : ''}
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="true">True</SelectItem>
            <SelectItem value="false">False</SelectItem>
          </SelectContent>
        </Select>
        {errors.defaultValue && (
          <p className="text-sm text-destructive">{errors.defaultValue}</p>
        )}
      </div>
    </div>
  );
}
