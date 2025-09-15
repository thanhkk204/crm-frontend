'use client';

import type { FieldConfig } from '@/types/fields/fields-config';
import DatePickerV2Field from '@/components/custom-fields/date-picker-field/date-picker-v2-field';
import { SelectScrollCountry } from '@/components/selects-scroll/select-scroll-country';
import { Badge } from '@/components/shadcn-ui/badge';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/shadcn-ui/card';
import { Input } from '@/components/shadcn-ui/input';
import { Label } from '@/components/shadcn-ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/shadcn-ui/select';
import { Switch } from '@/components/shadcn-ui/switch';
import { Textarea } from '@/components/shadcn-ui/textarea';
import { format, formatDistanceToNowStrict } from 'date-fns';
import { FaStar } from 'react-icons/fa6';
import { FiMail } from 'react-icons/fi';

type PreviewSectionProps = {
  config: FieldConfig;
  fieldType: string;
};

export function PreviewSection({ config, fieldType }: PreviewSectionProps) {
  const renderPreviewField = () => {
    const label = config.label || 'Field Label';
    const isRequired = config.required;

    switch (fieldType) {
      case 'TEXT':
        return (
          <div className="space-y-2">
            <Label>
              {label}
              {isRequired && <span className="text-destructive ml-1">*</span>}
            </Label>
            <Input
              placeholder={config.placeholder || 'Enter text'}
              defaultValue={config.defaultValue}
            />
            {config.description && (
              <p className="text-xs text-muted-foreground">
                {config.description}
              </p>
            )}
          </div>
        );
      case 'NUMBER': {
        const formatNumberValue = (value: number) => {
          const decimals = config.precision || 0;
          if (config.numberType === 'percentage') {
            return `${value.toFixed(decimals)}%`;
          }
          return value.toFixed(decimals);
        };

        return (
          <div className="space-y-2">
            <Label>
              {label}
              {isRequired && <span className="text-destructive ml-1">*</span>}
            </Label>
            <div className="relative">
              <Input
                type="number"
                placeholder={
                  config.numberType === 'percentage'
                    ? 'Enter percentage'
                    : 'Enter number'
                }
                defaultValue="2000"
                className="pr-8"
              />
              {config.numberType === 'percentage' && (
                <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
                  %
                </span>
              )}
            </div>
            {' '}
            <div className="text-xs text-muted-foreground">
              {`Preview: ${formatNumberValue(2000)}`}
            </div>
            {config.description && (
              <p className="text-xs text-muted-foreground">
                {config.description}
              </p>
            )}
          </div>
        );
      }

      case 'BOOLEAN':
        return (
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Switch id="preview-boolean" />
              <Label htmlFor="preview-boolean">
                {label}
                {isRequired && <span className="text-destructive ml-1">*</span>}
              </Label>
            </div>
            {' '}
            {config.description && (
              <p className="text-xs text-muted-foreground">
                {config.description}
              </p>
            )}
          </div>
        );
      case 'DATE':
      case 'DATETIME':
      case 'date':
      case 'datetime': {
        const now = new Date();
        const displayFormat = config.settings?.displayFormat || 'DEFAULT';
        const customFormat = config.settings?.customFormat;

        const getFormattedDate = (date: Date) => {
          if (displayFormat === 'RELATIVE') {
            return formatDistanceToNowStrict(date, { addSuffix: true });
          } else if (displayFormat === 'CUSTOM' && customFormat) {
            try {
              return format(date, customFormat);
            } catch (_e) {
              console.error('Error formatting date:', _e);
              return 'Invalid Format';
            }
          } else {
            // Default format
            return date.toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'short',
              day: 'numeric',
              hour: fieldType?.toLowerCase().includes('datetime')
                ? 'numeric'
                : undefined,
              minute: fieldType?.toLowerCase().includes('datetime')
                ? 'numeric'
                : undefined,
            });
          }
        };

        return (
          <div className="space-y-4">
            <Label>
              {label}
              {isRequired && <span className="text-destructive ml-1">*</span>}
            </Label>
            <DatePickerV2Field
              placeholder={
                fieldType?.toLowerCase().includes('datetime')
                  ? 'Select date and time'
                  : 'Select date'
              }
              selected={now}
              hiddenTime={fieldType?.toLowerCase() === 'date'}
              classWapper="w-full"
            />

            {/* Display Format Section */}
            <div className="space-y-3 pt-2 border-t">
              <div className="flex items-center gap-2">
                <div className="text-sm font-medium">Display Format</div>
                <div className="text-xs text-muted-foreground">
                  Preview:
                  {' '}
                  {getFormattedDate(now)}
                </div>
              </div>
            </div>

            {config.description && (
              <p className="text-xs text-muted-foreground">
                {config.description}
              </p>
            )}
          </div>
        );
      }

      case 'SELECT':
        return (
          <div className="space-y-2">
            <Label>
              {label}
              {isRequired && <span className="text-destructive ml-1">*</span>}
            </Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select an option" />
              </SelectTrigger>
              {' '}
              <SelectContent>
                {(config.options || []).map(option => (
                  <SelectItem
                    key={option.value || option.label}
                    value={option.value}
                  >
                    {option.label}
                  </SelectItem>
                ))}
                {(!config.options || config.options.length === 0) && (
                  <SelectItem value="sample" disabled>
                    Add options to see them here
                  </SelectItem>
                )}
              </SelectContent>
            </Select>
            {config.description && (
              <p className="text-xs text-muted-foreground">
                {config.description}
              </p>
            )}
          </div>
        );

      case 'MULTI_SELECT':
        return (
          <div className="space-y-2">
            <Label>
              {label}
              {isRequired && <span className="text-destructive ml-1">*</span>}
            </Label>
            {' '}
            <div className="min-h-[40px] border rounded-md p-2 flex flex-wrap gap-1">
              {(config.options || []).slice(0, 2).map(option => (
                <Badge
                  key={option.value || option.label}
                  variant="secondary"
                  className="text-xs"
                >
                  {option.label}
                </Badge>
              ))}
              {(!config.options || config.options.length === 0) && (
                <span className="text-sm text-muted-foreground">
                  Selected options will appear here
                </span>
              )}
            </div>
            {config.description && (
              <p className="text-xs text-muted-foreground">
                {config.description}
              </p>
            )}
          </div>
        );

      case 'CURRENCY':
        return (
          <div className="space-y-2">
            <Label>
              {label}
              {isRequired && <span className="text-destructive ml-1">*</span>}
            </Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-sm text-muted-foreground">
                {config.currency === 'USD'
                  ? '$'
                  : config.currency === 'EUR'
                    ? '€'
                    : config.currency === 'GBP'
                      ? '£'
                      : config.currency === 'JPY'
                        ? '¥'
                        : config.currency === 'VND'
                          ? '₫'
                          : '$'}
              </span>
              <Input className="pl-8" placeholder="0.00" />
            </div>
            {config.description && (
              <p className="text-xs text-muted-foreground">
                {config.description}
              </p>
            )}
          </div>
        );

      case 'RELATION':
        return (
          <div className="space-y-2">
            <Label>
              {label}
              {isRequired && <span className="text-destructive ml-1">*</span>}
            </Label>
            <Select>
              <SelectTrigger>
                <SelectValue
                  placeholder={`Select ${config.relatedObject || 'related item'}`}
                />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sample1">Sample Item 1</SelectItem>
                <SelectItem value="sample2">Sample Item 2</SelectItem>
                <SelectItem value="sample3">Sample Item 3</SelectItem>
              </SelectContent>
            </Select>
            <div className="text-xs text-muted-foreground">
              Relation type:
              {' '}
              {config.relationType === 'belongs_to_one'
                ? 'Belongs to one'
                : 'Has many'}
            </div>
            {config.description && (
              <p className="text-xs text-muted-foreground">
                {config.description}
              </p>
            )}
          </div>
        );

      case 'ADDRESS':
        return (
          <div className="space-y-2">
            <Label>
              {label}
              {isRequired && <span className="text-destructive ml-1">*</span>}
            </Label>
            <Input placeholder="Address Field: 456 Oak Street, Springfield" />
            {config.description && (
              <p className="text-xs text-muted-foreground">
                {config.description}
              </p>
            )}
          </div>
        );

      case 'PHONES':
        return (
          <div className="space-y-4">
            <Label>
              {label}
              {isRequired && <span className="text-destructive ml-1">*</span>}
            </Label>
            <div className="space-y-3">
              <div className="flex gap-2">
                <div className="w-[120px]">
                  <SelectScrollCountry
                    selected={config.defaultCountryCode}
                    name="preview-country-code"
                    placeholder="Code"
                    classWapper="w-full"
                    disabled
                  />
                </div>
                <Input placeholder="Phone number" className="flex-1" />
              </div>
            </div>
            {config.description && (
              <p className="text-xs text-muted-foreground">
                {config.description}
              </p>
            )}
          </div>
        );

      case 'EMAILS':
        return (
          <div className="space-y-2">
            <Label>
              {label}
              {isRequired && <span className="text-destructive ml-1">*</span>}
            </Label>
            <div className="relative">
              <Input placeholder="email@example.com" className="pr-10" />
              <FiMail className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            </div>
            {config.description && (
              <p className="text-xs text-muted-foreground">
                {config.description}
              </p>
            )}
          </div>
        );

      case 'LINKS':
        return (
          <div className="space-y-2">
            <Label>
              {label}
              {isRequired && <span className="text-destructive ml-1">*</span>}
            </Label>
            <Input placeholder="https://example.com" />
            {config.description && (
              <p className="text-xs text-muted-foreground">
                {config.description}
              </p>
            )}
          </div>
        );

      case 'FULL_NAME':
        return (
          <div className="space-y-2">
            <Label>
              {label}
              {isRequired && <span className="text-destructive ml-1">*</span>}
            </Label>
            <div className="grid grid-cols-2 gap-2">
              <Input placeholder="First name" />
              <Input placeholder="Last name" />
            </div>
            {config.description && (
              <p className="text-xs text-muted-foreground">
                {config.description}
              </p>
            )}
          </div>
        );

      case 'RATING':
        return (
          <div className="space-y-2">
            <Label>
              {label}
              {isRequired && <span className="text-destructive ml-1">*</span>}
            </Label>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map(star => (
                <FaStar
                  key={star}
                  className="h-5 w-5 text-yellow-400 fill-current cursor-pointer hover:scale-110 transition-transform"
                />
              ))}
            </div>
            {config.description && (
              <p className="text-xs text-muted-foreground">
                {config.description}
              </p>
            )}
          </div>
        );

      case 'RAW_JSON':
        return (
          <div className="space-y-2">
            <Label>
              {label}
              {isRequired && <span className="text-destructive ml-1">*</span>}
            </Label>
            <Textarea
              placeholder='{"key": "value"}'
              className="font-mono text-sm"
              rows={4}
            />
            {config.description && (
              <p className="text-xs text-muted-foreground">
                {config.description}
              </p>
            )}
          </div>
        );

      default:
        return (
          <div className="space-y-2">
            <Label>
              {label}
              {isRequired && <span className="text-destructive ml-1">*</span>}
            </Label>
            <Input placeholder={`Enter ${fieldType.toLowerCase()}`} />
            {config.description && (
              <p className="text-xs text-muted-foreground">
                {config.description}
              </p>
            )}
          </div>
        );
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Badge variant="outline">{fieldType}</Badge>
          Preview
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="p-4 border rounded-lg bg-muted/30">
          {renderPreviewField()}
        </div>
        <p className="text-xs text-muted-foreground mt-3">
          This is how your field will appear when creating or editing records.
        </p>
      </CardContent>
    </Card>
  );
}
