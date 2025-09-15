'use client';

import type { FieldConfig } from '@/types/fields/fields-config';
import type { ValidationErrors } from '@/utils/validations/validation';
import { Button } from '@/components/shadcn-ui/button';
import { Input } from '@/components/shadcn-ui/input';
import { Label } from '@/components/shadcn-ui/label';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/shadcn-ui/popover';
import { Switch } from '@/components/shadcn-ui/switch';
import { ICONS } from '@/types/fields/fields-type';
import { generateFieldName } from '@/utils/validations/validation';
import { useState } from 'react';

type IconAndNameSectionProps = {
  config: FieldConfig;
  setConfig: (config: FieldConfig) => void;
  fieldType: string;
  errors: ValidationErrors;
};

export function IconAndNameSection({
  config,
  setConfig,
  fieldType,
  errors,
}: IconAndNameSectionProps) {
  const [iconPopoverOpen, setIconPopoverOpen] = useState(false);

  const handleLabelChange = (label: string) => {
    const newConfig = { ...config, label };

    if (config.syncLabelWithName && fieldType !== 'RELATION') {
      // Auto-generate name from label
      const name = generateFieldName(label);
      newConfig.name = name;
    }

    setConfig(newConfig);
  };

  const SelectedIcon
    = ICONS[config.icon as keyof typeof ICONS] || ICONS.Database;

  return (
    <div className="space-y-4">
      <h3 className="font-medium">Icon and Name</h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label>Field Icon</Label>
          <Popover open={iconPopoverOpen} onOpenChange={setIconPopoverOpen}>
            <PopoverTrigger asChild>
              <Button variant="outline" className="w-full justify-start">
                <SelectedIcon className="h-4 w-4 mr-2" />
                {config.icon}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80">
              <div className="grid grid-cols-6 gap-2">
                {Object.entries(ICONS).map(([name, Icon]) => (
                  <Button
                    key={name}
                    variant={config.icon === name ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => {
                      setConfig({ ...config, icon: name });
                      setIconPopoverOpen(false);
                    }}
                    className="h-10 w-10 p-0"
                  >
                    <Icon className="h-4 w-4" />
                  </Button>
                ))}
              </div>
            </PopoverContent>
          </Popover>
        </div>

        <div className="space-y-2">
          <Label htmlFor="label">Field Label *</Label>
          <Input
            id="label"
            value={config.label}
            onChange={e => handleLabelChange(e.target.value)}
            placeholder="Enter field label"
            className={errors.label ? 'border-destructive' : ''}
          />
          {errors.label && (
            <p className="text-sm text-destructive">{errors.label}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="name">Field Name *</Label>
          <Input
            id="name"
            value={config.name}
            onChange={e => setConfig({ ...config, name: e.target.value })}
            placeholder="field_name"
            className={errors.name ? 'border-destructive' : ''}
          />
          {errors.name && (
            <p className="text-sm text-destructive">{errors.name}</p>
          )}
        </div>
      </div>

      {fieldType !== 'RELATION' && (
        <div className="flex items-center space-x-2">
          <Switch
            id="sync"
            checked={config.syncLabelWithName}
            onCheckedChange={checked =>
              setConfig({ ...config, syncLabelWithName: checked })}
          />
          <Label htmlFor="sync" className="text-sm">
            Sync field name with label
          </Label>
        </div>
      )}
    </div>
  );
}
