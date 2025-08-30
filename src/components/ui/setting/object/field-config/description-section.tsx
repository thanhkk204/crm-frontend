'use client';

import type { FieldConfig } from '@/types/fields/fields-config';
import { Label } from '@/components/shadcn-ui/label';
import { Textarea } from '@/components/shadcn-ui/textarea';

type DescriptionSectionProps = {
  config: FieldConfig;
  setConfig: (config: FieldConfig) => void;
};

export function DescriptionSection({
  config,
  setConfig,
}: DescriptionSectionProps) {
  return (
    <div className="space-y-4">
      <h3 className="font-medium">Description</h3>

      <div className="space-y-2">
        <Label htmlFor="description">Field Description</Label>
        <Textarea
          id="description"
          value={config.description}
          onChange={e =>
            setConfig({ ...config, description: e.target.value })}
          placeholder="Describe what this field is used for..."
          className="min-h-[80px]"
        />
        <p className="text-xs text-muted-foreground">
          This description will help users understand the purpose of this field.
        </p>
      </div>
    </div>
  );
}
