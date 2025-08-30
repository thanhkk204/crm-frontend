import type { FieldConfig } from '@/types/fields/fields-config';
import type { ValidationErrors } from '@/utils/validations/validation';
import { Button } from '@/components/shadcn-ui/button';
import { Input } from '@/components/shadcn-ui/input';
import { Label } from '@/components/shadcn-ui/label';
import { FaPlus, FaStar, FaTrash } from 'react-icons/fa6';

type SelectFieldConfigProps = {
  config: FieldConfig;
  setConfig: (config: FieldConfig) => void;
  errors: ValidationErrors;
};

export function SelectFieldConfig({
  config,
  setConfig,
  errors,
}: SelectFieldConfigProps) {
  const addOption = () => {
    const options = config.options || [];
    let nextIndex = 1;
    while (options.some(opt => opt.value === `OPTION_${nextIndex}`)) {
      nextIndex++;
    }
    const newOption = { label: '', value: `OPTION_${nextIndex}` };
    setConfig({
      ...config,
      options: [...options, newOption],
    });
  };

  const handleOptionChange = (index: number, newLabel: string) => {
    const newOptions = [...(config.options || [])];
    const option = newOptions[index];
    if (option) {
      newOptions[index] = {
        ...option,
        label: newLabel,
        value: option.value || `OPTION_${index}`,
      };
      // If this option was the default value, update the default value to match the new value
      if (config.defaultValue === option.value) {
        setConfig({
          ...config,
          options: newOptions,
          defaultValue: option.value,
        });
      } else {
        setConfig({ ...config, options: newOptions });
      }
    }
  };

  const handleRemoveOption = (index: number) => {
    const option = config.options?.[index];
    const newOptions = [...(config.options || [])];
    newOptions.splice(index, 1);
    // If the removed option was the default value, clear the default value
    if (config.defaultValue === option?.value) {
      setConfig({ ...config, options: newOptions, defaultValue: undefined });
    } else {
      setConfig({ ...config, options: newOptions });
    }
  };

  const handleSetDefaultValue = (optionValue: string) => {
    if (config.defaultValue === optionValue) {
      // Remove default value
      setConfig({ ...config, defaultValue: undefined });
    } else {
      // Set as default value using the option's value
      setConfig({ ...config, defaultValue: optionValue });
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Label>Options</Label>
        <Button type="button" variant="outline" size="sm" onClick={addOption}>
          <FaPlus className="h-4 w-4 mr-2" />
          Add Option
        </Button>
      </div>

      {errors.options && (
        <p className="text-sm text-destructive">{errors.options}</p>
      )}
      <div className="space-y-2 max-h-60 overflow-y-auto">
        {(config.options || []).map((option, index) => (
          <div
            key={option.value || `option-${index}`}
            className="flex items-center gap-2"
          >
            <Input
              placeholder="Option label"
              value={option.label}
              onChange={e => handleOptionChange(index, e.target.value)}
              className="flex-1"
            />
            <Button
              type="button"
              variant={
                config.defaultValue === option.value ? 'default' : 'ghost'
              }
              size="sm"
              onClick={() => handleSetDefaultValue(option.value)}
              className="shrink-0"
            >
              {config.defaultValue === option.value
                ? (
                    <FaStar className="h-4 w-4" />
                  )
                : (
                    <FaStar className="h-4 w-4 text-muted-foreground" />
                  )}
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => handleRemoveOption(index)}
              className="shrink-0"
            >
              <FaTrash className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>

      {(!config.options || config.options.length === 0) && (
        <p className="text-sm text-muted-foreground text-center py-4">
          No options added yet. Click "Add Option" to get started.
        </p>
      )}

      {config.defaultValue && (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <FaStar className="h-4 w-4" />
          <span>
            Default value:
            {' '}
            {
              config.options?.find(opt => opt.value === config.defaultValue)
                ?.label
            }
          </span>
        </div>
      )}
    </div>
  );
}
