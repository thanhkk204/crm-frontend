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

type NumberFieldConfigProps = {
  config: FieldConfig;
  setConfig: (config: FieldConfig) => void;
  errors: ValidationErrors;
};

export function NumberFieldConfig({
  config,
  setConfig,
  errors,
}: NumberFieldConfigProps) {
  return (
    <div className="space-y-4">
      {/* Number type selector */}
      <div className="space-y-2">
        <Label htmlFor="numberType">Number type</Label>
        <p className="text-sm text-muted-foreground">
          Display as a plain number or a percentage
        </p>
        <Select
          value={config.numberType || 'number'}
          onValueChange={value =>
            setConfig({
              ...config,
              numberType: value as 'number' | 'percentage',
            })}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="number">Number</SelectItem>
            <SelectItem value="percentage">Percentage</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Number of decimals */}
      <div className="space-y-2">
        <Label htmlFor="precision">Number of decimals</Label>
        <p className="text-sm text-muted-foreground">E.g. 1000 for 0 decimal</p>
        <Select
          value={config.precision?.toString() || '0'}
          onValueChange={value =>
            setConfig({ ...config, precision: Number.parseInt(value) })}
        >
          <SelectTrigger
            className={errors.precision ? 'border-destructive' : ''}
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="0">0</SelectItem>
            <SelectItem value="1">1</SelectItem>
            <SelectItem value="2">2</SelectItem>
            <SelectItem value="3">3</SelectItem>
            <SelectItem value="4">4</SelectItem>
            <SelectItem value="5">5</SelectItem>
          </SelectContent>
        </Select>
        {errors.precision && (
          <p className="text-sm text-destructive">{errors.precision}</p>
        )}
      </div>
    </div>
  );
}
