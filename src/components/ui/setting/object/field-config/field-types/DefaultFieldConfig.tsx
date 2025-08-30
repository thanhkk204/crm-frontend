import type { FieldConfig } from '@/types/fields/fields-config';
import type { ValidationErrors } from '@/utils/validations/validation';
import { Badge } from '@/components/shadcn-ui/badge';

type DefaultFieldConfigProps = {
  config: FieldConfig;
  fieldType: string;
  errors: ValidationErrors;
};

export function DefaultFieldConfig({ fieldType }: DefaultFieldConfigProps) {
  return (
    <div className="text-center py-8">
      <Badge variant="secondary" className="mb-2">
        {fieldType}
      </Badge>
      <p className="text-sm text-muted-foreground">
        This field type has a simple configuration and will be available in the
        preview.
      </p>
    </div>
  );
}
