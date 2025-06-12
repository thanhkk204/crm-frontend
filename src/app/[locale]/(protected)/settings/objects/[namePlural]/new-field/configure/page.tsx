'use client';

import type { FieldConfig } from '@/types/fields/fields-config';
import type { ValidationErrors } from '@/utils/validations/validation';
import { ArrowLeftSidebar } from '@/components/icons';
import { Badge } from '@/components/shadcn-ui/badge';
import { Button } from '@/components/shadcn-ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/shadcn-ui/card';
import { DescriptionSection } from '@/components/ui/setting/object/field-config/description-section';
import { IconAndNameSection } from '@/components/ui/setting/object/field-config/icon-and-name-section';
import { PreviewSection } from '@/components/ui/setting/object/field-config/preview-section';
import { ValuesSection } from '@/components/ui/setting/object/field-config/values-section';
import { FIELD_TYPES } from '@/types/fields/fields-type';
import { validateFieldConfig } from '@/utils/validations/validation';
import { AlertDialog, AlertDialogDescription } from '@radix-ui/react-alert-dialog';
import { Separator } from '@radix-ui/react-dropdown-menu';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { FaEye } from 'react-icons/fa6';
import { FiAlertCircle, FiSave } from 'react-icons/fi';
import { toast } from 'sonner';

export default function ConfigureFieldPage() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const fieldType = searchParams.get('fieldType');
  const namePlural = Array.isArray(params.namePlural)
    ? params.namePlural[0]
    : params.namePlural || '';

  const [config, setConfig] = useState<FieldConfig>({
    icon: 'Database',
    label: '',
    name: '',
    description: '',
    syncLabelWithName: true,
    required: false,
    // Set default values for relation
    relationType: 'has_many',
    displayField: 'name',
    // Set default values for address
    includeCountry: true,
    includeState: true,
    includeCity: true,
    includeZip: true,
    // Set default values for other fields
    currency: 'USD',
    format: 'MM/DD/YYYY',
    precision: 0,
    defaultCountryCode: 'US',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [hasAttemptedSave, setHasAttemptedSave] = useState(false);

  // Get field type info
  const fieldTypeInfo = FIELD_TYPES.find(ft => ft.id === fieldType);
  useEffect(() => {
    if (!fieldType || !namePlural) {
      router.push(`/settings/objects/${namePlural || 'unknown'}/new-field/select`);
    }
  }, [fieldType, namePlural, router]);

  // Real-time validation after first save attempt
  useEffect(() => {
    if (hasAttemptedSave && fieldType) {
      const validationErrors = validateFieldConfig(config, fieldType);
      setErrors(validationErrors);
    }
  }, [config, fieldType, hasAttemptedSave]);

  const handleSave = async () => {
    setHasAttemptedSave(true);

    if (!fieldType) {
      toast.error('Field type is missing');
      return;
    }

    const validationErrors = validateFieldConfig(config, fieldType);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      toast.error('Please fix the validation errors before saving');
      return;
    }

    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Simulate duplicate field name check (5% chance for demo)
      const isDuplicate = Math.random() < 0.05;
      if (isDuplicate) {
        setErrors({ name: 'A field with this name already exists. Please choose a different name.' });
        toast.error('A field with this name already exists. Please choose a different name.');
        return;
      }

      // Simulate network error (2% chance for demo)
      const hasNetworkError = Math.random() < 0.02;
      if (hasNetworkError) {
        throw new Error('Network error');
      }
      toast.success(`${config.label} field has been added to your ${namePlural} object.`);

      // Navigate back to object settings
      router.push(`/settings/objects/${namePlural}`);
    } catch (error) {
      console.error('Error creating field:', error);
      toast.error('There was an error creating your field. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  const handleBack = () => {
    router.push(`/settings/objects/${namePlural}/new-field/select`);
  };
  if (!fieldType || !namePlural) {
    return (
      <div className="container mx-auto p-6 max-w-7xl">
        <div className="text-center py-12">
          <FiAlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">Missing Information</h1>
          <p className="text-muted-foreground mb-4">Field type or object name is missing from the URL</p>
          <Button onClick={() => router.push('/')}>Go to Home</Button>
        </div>
      </div>
    );
  }

  if (!fieldTypeInfo) {
    return (
      <div className="container mx-auto p-6 max-w-7xl">
        <div className="text-center py-12">
          <FiAlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">Invalid Field Type</h1>
          <p className="text-muted-foreground mb-4">
            The field type "
            {fieldType}
            " is not supported
          </p>
          <Button onClick={handleBack}>Back to Field Types</Button>
        </div>
      </div>
    );
  }

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <div className="container mx-auto p-6 max-w-7xl">
      <div className="mb-6">
        <Button variant="ghost" onClick={handleBack} className="mb-4">
          <ArrowLeftSidebar className="h-4 w-4 mr-2" />
          Back to field types
        </Button>

        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2">2. Configure field</h1>
            <div className="flex items-center gap-2">
              <span className="text-muted-foreground">Field type:</span>
              <Badge variant="secondary">{fieldTypeInfo.name}</Badge>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" disabled>
              <FaEye className="h-4 w-4 mr-2" />
              Preview
            </Button>
            <Button onClick={handleSave} disabled={isLoading}>
              <FiSave className="h-4 w-4 mr-2" />
              {isLoading ? 'Saving...' : 'Save Field'}
            </Button>
          </div>
        </div>
      </div>

      {hasErrors && hasAttemptedSave && (
        <AlertDialog>
          <FiAlertCircle className="h-4 w-4" />
          <AlertDialogDescription>Please fix the validation errors below before saving the field.</AlertDialogDescription>
        </AlertDialog>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Field Configuration</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <IconAndNameSection config={config} setConfig={setConfig} fieldType={fieldType} errors={errors} />

              <Separator />

              <DescriptionSection config={config} setConfig={setConfig} />

              <Separator />

              <ValuesSection config={config} setConfig={setConfig} fieldType={fieldType} errors={errors} />
            </CardContent>
          </Card>
        </div>

        <div className="lg:sticky lg:top-6">
          <PreviewSection config={config} fieldType={fieldType} />
        </div>
      </div>
    </div>
  );
}
