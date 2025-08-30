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
import { TEXT_DATA_MODEL_SELECT_OPTIONS } from '@/constants/text-data-model-select-options';

type TextFieldConfigProps = {
  config: FieldConfig;
  setConfig: (config: FieldConfig) => void;
  errors: ValidationErrors;
};

export function TextFieldConfig({ config, setConfig }: TextFieldConfigProps) {
  const handleDisplayedMaxRowsChange = (value: number) => {
    setConfig({
      ...config,
      settings: {
        ...config.settings,
        displayedMaxRows: value,
      },
    });
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label>Wrap on record pages</Label>
          <p className="text-sm text-muted-foreground">
            Display text on multiple lines
          </p>
        </div>
        <Select
          value={String(config.settings?.displayedMaxRows || 0)}
          onValueChange={value => handleDisplayedMaxRowsChange(Number(value))}
        >
          <SelectTrigger>
            <SelectValue placeholder="Deactivated" />
          </SelectTrigger>
          <SelectContent>
            {TEXT_DATA_MODEL_SELECT_OPTIONS.map(option => (
              <SelectItem key={option.value} value={String(option.value)}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
