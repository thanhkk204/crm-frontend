import type { FieldConfig } from '@/types/fields/fields-config';
import type { ValidationErrors } from '@/utils/validations/validation';
import { Input } from '@/components/shadcn-ui/input';
import { Label } from '@/components/shadcn-ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/shadcn-ui/select';

type DateTimeFieldConfigProps = {
  config: FieldConfig;
  setConfig: (config: FieldConfig) => void;
  fieldType: string;
  errors: ValidationErrors;
};

export function DateTimeFieldConfig({
  config,
  setConfig,
}: DateTimeFieldConfigProps) {
  const handleDisplayFormatTypeChange = (
    value: 'RELATIVE' | 'DEFAULT' | 'CUSTOM',
  ) => {
    setConfig({
      ...config,
      settings: {
        ...config.settings,
        displayFormat: value,
      },
    });
  };

  const handleCustomFormatChange = (value: string) => {
    setConfig({
      ...config,
      settings: {
        ...config.settings,
        customFormat: value,
      },
    });
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="displayFormat">Display Format</Label>
        <p className="text-sm text-muted-foreground">
          Choose the format used to display date value
        </p>
        <Select
          value={config.settings?.displayFormat || 'DEFAULT'}
          onValueChange={value =>
            handleDisplayFormatTypeChange(
              value as 'RELATIVE' | 'DEFAULT' | 'CUSTOM',
            )}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="RELATIVE">Relative</SelectItem>
            <SelectItem value="DEFAULT">Default</SelectItem>
            <SelectItem value="CUSTOM">Custom</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {config.settings?.displayFormat === 'CUSTOM' && (
        <div className="space-y-2">
          <Label htmlFor="customFormat">Custom Format</Label>
          <Input
            id="customFormat"
            placeholder="Format e.g. d-MMM-y (qqq'y')"
            value={config.settings?.customFormat || ''}
            onChange={e => handleCustomFormatChange(e.target.value)}
            className="font-mono text-sm"
          />
        </div>
      )}
    </div>
  );
}
