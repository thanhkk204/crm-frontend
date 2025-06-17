'use client';

import type { FieldConfig } from '@/types/fields/fields-config';
import type { ValidationErrors } from '@/utils/validations/validation';
import { Badge } from '@/components/shadcn-ui/badge';
import { Button } from '@/components/shadcn-ui/button';
import { Input } from '@/components/shadcn-ui/input';
import { Label } from '@/components/shadcn-ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/shadcn-ui/select';
import { Switch } from '@/components/shadcn-ui/switch';
import { isNaN } from 'lodash-es';
import { FaDatabase, FaPlus, FaStar, FaTrash } from 'react-icons/fa6';

type ValuesSectionProps = {
  config: FieldConfig;
  setConfig: (config: FieldConfig) => void;
  fieldType: string;
  errors: ValidationErrors;
};

export function ValuesSection({ config, setConfig, fieldType, errors }: ValuesSectionProps) {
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

  const handleNumberInput = (field: keyof FieldConfig, value: string) => {
    const numValue = value === '' ? undefined : Number(value);
    if (value === '' || !isNaN(numValue!)) {
      setConfig({ ...config, [field]: numValue });
    }
  };
  const renderFieldSpecificConfig = () => {
    switch (fieldType) {
      case 'BOOLEAN':
      case 'boolean':
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="defaultValue">Default Value</Label>
              <p className="text-sm text-muted-foreground">Select the default value for this boolean field</p>
              <Select
                value={config.defaultValue?.toString() || 'false'}
                onValueChange={value => setConfig({ ...config, defaultValue: value === 'true' })}
              >
                <SelectTrigger className={errors.defaultValue ? 'border-destructive' : ''}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="true">True</SelectItem>
                  <SelectItem value="false">False</SelectItem>
                </SelectContent>
              </Select>
              {errors.defaultValue && <p className="text-sm text-destructive">{errors.defaultValue}</p>}
            </div>
          </div>
        );

      case 'TEXT':
        return (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              No additional configuration needed for text fields.
            </p>
          </div>
        );

      case 'NUMBER':
        return (
          <div className="space-y-4">
            {/* Number type selector */}
            <div className="space-y-2">
              <Label htmlFor="numberType">Number type</Label>
              <p className="text-sm text-muted-foreground">Display as a plain number or a percentage</p>
              <Select
                value={config.numberType || 'number'}
                onValueChange={value => setConfig({ ...config, numberType: value as 'number' | 'percentage' })}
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
                onValueChange={value => setConfig({ ...config, precision: Number.parseInt(value) })}
              >
                <SelectTrigger className={errors.precision ? 'border-destructive' : ''}>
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
              {errors.precision && <p className="text-sm text-destructive">{errors.precision}</p>}
            </div>
          </div>
        );

      case 'CURRENCY':
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="currency">Currency</Label>
              <Select
                value={config.currency || 'USD'}
                onValueChange={value => setConfig({ ...config, currency: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="USD">USD - US Dollar</SelectItem>
                  <SelectItem value="EUR">EUR - Euro</SelectItem>
                  <SelectItem value="GBP">GBP - British Pound</SelectItem>
                  <SelectItem value="JPY">JPY - Japanese Yen</SelectItem>
                  <SelectItem value="VND">VND - Vietnamese Dong</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="min">Minimum Amount</Label>
                <Input
                  id="min"
                  type="number"
                  min="0"
                  step="0.01"
                  value={config.min || ''}
                  onChange={e => handleNumberInput('min', e.target.value)}
                  placeholder="0"
                  className={errors.min ? 'border-destructive' : ''}
                />
                {errors.min && <p className="text-sm text-destructive">{errors.min}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="max">Maximum Amount</Label>
                <Input
                  id="max"
                  type="number"
                  min="0"
                  step="0.01"
                  value={config.max || ''}
                  onChange={e => handleNumberInput('max', e.target.value)}
                  placeholder="1000000"
                />
              </div>
            </div>
          </div>
        );

      case 'DATE':
      case 'DATE_TIME':
      case 'date':
      case 'datetime':
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="format">Date Format</Label>
              <Select
                value={config.format || 'MM/DD/YYYY'}
                onValueChange={value => setConfig({ ...config, format: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                  <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                  <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                  <SelectItem value="DD MMM YYYY">DD MMM YYYY</SelectItem>
                </SelectContent>
              </Select>
            </div>
            {(fieldType === 'DATE_TIME' || fieldType === 'datetime') && (
              <div className="space-y-2">
                <Label htmlFor="timeFormat">Time Format</Label>
                <Select
                  value={config.timeFormat || '24h'}
                  onValueChange={value => setConfig({ ...config, timeFormat: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="12h">12-hour (AM/PM)</SelectItem>
                    <SelectItem value="24h">24-hour</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>
        );

      case 'SELECT':
      case 'MULTI_SELECT':
        return (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>Options</Label>
              <Button type="button" variant="outline" size="sm" onClick={addOption}>
                <FaPlus className="h-4 w-4 mr-2" />
                Add Option
              </Button>
            </div>

            {errors.options && <p className="text-sm text-destructive">{errors.options}</p>}
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {(config.options || []).map((option, index) => (
                <div key={option.value || `option-${index}`} className="flex items-center gap-2">
                  <Input
                    placeholder="Option label"
                    value={option.label}
                    onChange={e => handleOptionChange(index, e.target.value)}
                    className="flex-1"
                  />
                  <Button
                    type="button"
                    variant={config.defaultValue === option.value ? 'default' : 'ghost'}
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
                  {config.options?.find(opt => opt.value === config.defaultValue)?.label}
                </span>
              </div>
            )}
          </div>
        );

      case 'RELATION':
        return (
          <div className="space-y-6">
            {/* Preview Section */}
            <div className="space-y-2">
              <Label>Preview</Label>
              <div className="border rounded-lg p-4 bg-muted/30">
                <div className="flex items-center justify-center gap-4">
                  {/* Source Object */}
                  <div className="flex flex-col items-center gap-2">
                    <div className="border rounded-lg p-3 bg-background min-w-[120px]">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-4 h-4 bg-primary/20 rounded"></div>
                        <span className="text-sm font-medium">{config.name || 'New Field'}</span>
                        <Badge variant="secondary" className="text-xs">
                          Standard
                        </Badge>
                      </div>
                      <Input placeholder="New Field:" className="h-8 text-sm" disabled />
                    </div>
                  </div>

                  {/* Arrow */}
                  <div className="text-muted-foreground">{config.relationType === 'belongs_to_one' ? '→' : '⇄'}</div>

                  {/* Target Object */}
                  <div className="flex flex-col items-center gap-2">
                    <div className="border rounded-lg p-3 bg-background min-w-[120px]">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-4 h-4 bg-primary/20 rounded"></div>
                        <span className="text-sm font-medium">{config.relatedObject || 'Object'}</span>
                        <Badge variant="secondary" className="text-xs">
                          Standard
                        </Badge>
                      </div>
                      <Input placeholder={`${config.displayField || 'Field'}:`} className="h-8 text-sm" disabled />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Configuration */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="relationType">Relation type</Label>
                <Select
                  value={config.relationType || 'has_many'}
                  onValueChange={value => setConfig({ ...config, relationType: value as 'has_many' | 'belongs_to_one' })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="has_many">
                      <div className="flex items-center gap-2">
                        <FaDatabase className="h-4 w-4" />
                        Has many
                      </div>
                    </SelectItem>
                    <SelectItem value="belongs_to_one">
                      <div className="flex items-center gap-2">
                        <FaDatabase className="h-4 w-4" />
                        Belongs to one
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="relatedObject">Object destination</Label>
                <Select
                  value={config.relatedObject || ''}
                  onValueChange={value => setConfig({ ...config, relatedObject: value })}
                >
                  <SelectTrigger className={errors.relatedObject ? 'border-destructive' : ''}>
                    <SelectValue placeholder="Select object" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="companies">
                      <div className="flex items-center gap-2">
                        <FaDatabase className="h-4 w-4" />
                        Companies
                      </div>
                    </SelectItem>
                    <SelectItem value="contacts">
                      <div className="flex items-center gap-2">
                        <FaDatabase className="h-4 w-4" />
                        Contacts
                      </div>
                    </SelectItem>
                    <SelectItem value="deals">
                      <div className="flex items-center gap-2">
                        <FaDatabase className="h-4 w-4" />
                        Deals
                      </div>
                    </SelectItem>
                    <SelectItem value="notes">
                      <div className="flex items-center gap-2">
                        <FaDatabase className="h-4 w-4" />
                        Notes
                      </div>
                    </SelectItem>
                    <SelectItem value="products">
                      <div className="flex items-center gap-2">
                        <FaDatabase className="h-4 w-4" />
                        Products
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
                {errors.relatedObject && <p className="text-sm text-destructive">{errors.relatedObject}</p>}
              </div>
            </div>

            {/* Display Field Selection */}
            <div className="space-y-2">
              <Label htmlFor="displayField">Display Field</Label>
              <Select
                value={config.displayField || 'name'}
                onValueChange={value => setConfig({ ...config, displayField: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="name">Name</SelectItem>
                  <SelectItem value="title">Title</SelectItem>
                  <SelectItem value="email">Email</SelectItem>
                  <SelectItem value="id">ID</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      case 'ADDRESS':
        return (
          <div className="space-y-4">
            <Label>Address Components</Label>
            <div className="space-y-3">
              {[
                { key: 'includeCountry', label: 'Include Country', defaultValue: true },
                { key: 'includeState', label: 'Include State/Province', defaultValue: true },
                { key: 'includeCity', label: 'Include City', defaultValue: true },
                { key: 'includeZip', label: 'Include ZIP/Postal Code', defaultValue: true },
              ].map(({ key, label, defaultValue }) => (
                <div key={key} className="flex items-center space-x-2">
                  <Switch
                    id={key}
                    checked={(config[key as keyof FieldConfig] as boolean) ?? defaultValue}
                    onCheckedChange={checked => setConfig({ ...config, [key]: checked })}
                  />
                  <Label htmlFor={key} className="text-sm">
                    {label}
                  </Label>
                </div>
              ))}
            </div>
          </div>
        );

      case 'PHONES':
        return (
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Switch
                id="allowMultiplePhones"
                checked={config.allowMultiplePhones || false}
                onCheckedChange={checked => setConfig({ ...config, allowMultiplePhones: checked })}
              />
              <Label htmlFor="allowMultiplePhones" className="text-sm">
                Allow multiple phone numbers
              </Label>
            </div>

            <div className="space-y-2">
              <Label htmlFor="defaultCountryCode">Default Country Code</Label>
              <Select
                value={config.defaultCountryCode || 'US'}
                onValueChange={value => setConfig({ ...config, defaultCountryCode: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="US">🇺🇸 United States (+1)</SelectItem>
                  <SelectItem value="VN">🇻🇳 Vietnam (+84)</SelectItem>
                  <SelectItem value="GB">🇬🇧 United Kingdom (+44)</SelectItem>
                  <SelectItem value="DE">🇩🇪 Germany (+49)</SelectItem>
                  <SelectItem value="FR">🇫🇷 France (+33)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        );

      default:
        return (
          <div className="text-center py-8">
            <Badge variant="secondary" className="mb-2">
              {fieldType}
            </Badge>
            <p className="text-sm text-muted-foreground">
              This field type has a simple configuration and will be available in the preview.
            </p>
          </div>
        );
    }
  };
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-medium">Values</h3>
        <p className="text-sm text-muted-foreground">The values of this field</p>
      </div>

      {renderFieldSpecificConfig()}
    </div>
  );
}
