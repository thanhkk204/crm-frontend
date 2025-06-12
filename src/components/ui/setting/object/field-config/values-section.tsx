'use client';

import type { FieldConfig, FieldOption } from '@/types/fields/fields-config';
import type { ValidationErrors } from '@/utils/validations/validation';
import { Badge } from '@/components/shadcn-ui/badge';
import { Button } from '@/components/shadcn-ui/button';
import { Input } from '@/components/shadcn-ui/input';
import { Label } from '@/components/shadcn-ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/shadcn-ui/select';
import { Switch } from '@/components/shadcn-ui/switch';
import { isNaN } from 'lodash-es';
import { FaDatabase, FaPlus, FaTwitter } from 'react-icons/fa6';

type ValuesSectionProps = {
  config: FieldConfig;
  setConfig: (config: FieldConfig) => void;
  fieldType: string;
  errors: ValidationErrors;
};

export function ValuesSection({ config, setConfig, fieldType, errors }: ValuesSectionProps) {
  const addOption = () => {
    const options = config.options || [];
    setConfig({
      ...config,
      options: [...options, { label: '', value: '' }],
    });
  };

  const removeOption = (index: number) => {
    const options = config.options || [];
    setConfig({
      ...config,
      options: options.filter((_, i) => i !== index),
    });
  };

  const updateOption = (index: number, field: keyof FieldOption, value: string) => {
    const options = config.options || [];
    const newOptions = [...options];
    newOptions[index] = {
      label: newOptions[index]?.label || '',
      value: newOptions[index]?.value || '',
      ...newOptions[index],
      [field]: value,
    };
    setConfig({ ...config, options: newOptions });
  };

  const handleNumberInput = (field: keyof FieldConfig, value: string) => {
    const numValue = value === '' ? undefined : Number(value);
    if (value === '' || !isNaN(numValue!)) {
      setConfig({ ...config, [field]: numValue });
    }
  };

  const renderFieldSpecificConfig = () => {
    switch (fieldType) {
      case 'TEXT':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="placeholder">Placeholder</Label>
                <Input
                  id="placeholder"
                  value={config.placeholder || ''}
                  onChange={e => setConfig({ ...config, placeholder: e.target.value })}
                  placeholder="Enter placeholder text"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="defaultValue">Default Value</Label>
                <Input
                  id="defaultValue"
                  value={config.defaultValue || ''}
                  onChange={e => setConfig({ ...config, defaultValue: e.target.value })}
                  placeholder="Enter default value"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="minLength">Min Length</Label>
                <Input
                  id="minLength"
                  type="number"
                  min="0"
                  value={config.minLength || ''}
                  onChange={e => handleNumberInput('minLength', e.target.value)}
                  placeholder="0"
                  className={errors.minLength ? 'border-destructive' : ''}
                />
                {errors.minLength && <p className="text-sm text-destructive">{errors.minLength}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="maxLength">Max Length</Label>
                <Input
                  id="maxLength"
                  type="number"
                  min="1"
                  value={config.maxLength || ''}
                  onChange={e => handleNumberInput('maxLength', e.target.value)}
                  placeholder="255"
                  className={errors.maxLength ? 'border-destructive' : ''}
                />
                {errors.maxLength && <p className="text-sm text-destructive">{errors.maxLength}</p>}
              </div>
            </div>
          </div>
        );

      case 'NUMBER':
        return (
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="min">Minimum</Label>
                <Input
                  id="min"
                  type="number"
                  value={config.min || ''}
                  onChange={e => handleNumberInput('min', e.target.value)}
                  placeholder="0"
                  className={errors.min ? 'border-destructive' : ''}
                />
                {errors.min && <p className="text-sm text-destructive">{errors.min}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="max">Maximum</Label>
                <Input
                  id="max"
                  type="number"
                  value={config.max || ''}
                  onChange={e => handleNumberInput('max', e.target.value)}
                  placeholder="100"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="step">Step</Label>
                <Input
                  id="step"
                  type="number"
                  min="0"
                  step="any"
                  value={config.step || ''}
                  onChange={e => handleNumberInput('step', e.target.value)}
                  placeholder="1"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="precision">Decimal Places</Label>
              <Select
                value={config.precision?.toString() || '0'}
                onValueChange={value => setConfig({ ...config, precision: Number.parseInt(value) })}
              >
                <SelectTrigger className={errors.precision ? 'border-destructive' : ''}>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0">0 (Integer)</SelectItem>
                  <SelectItem value="1">1</SelectItem>
                  <SelectItem value="2">2</SelectItem>
                  <SelectItem value="3">3</SelectItem>
                  <SelectItem value="4">4</SelectItem>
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
                <div key={index} className="flex items-center gap-2">
                  <Input
                    placeholder="Option label"
                    value={option.label}
                    onChange={e => updateOption(index, 'label', e.target.value)}
                    className="flex-1"
                  />
                  <Input
                    placeholder="Option value"
                    value={option.value}
                    onChange={e => updateOption(index, 'value', e.target.value)}
                    className="flex-1"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => removeOption(index)}
                    className="shrink-0"
                  >
                    <FaTwitter className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>

            {(!config.options || config.options.length === 0) && (
              <p className="text-sm text-muted-foreground text-center py-4">
                No options added yet. Click "Add Option" to get started.
              </p>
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
        <div className="flex items-center space-x-2">
          <Switch
            id="required"
            checked={config.required || false}
            onCheckedChange={checked => setConfig({ ...config, required: checked })}
          />
          <Label htmlFor="required" className="text-sm">
            Required
          </Label>
        </div>
      </div>

      {renderFieldSpecificConfig()}
    </div>
  );
}
