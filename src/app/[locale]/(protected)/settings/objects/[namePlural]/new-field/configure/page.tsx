'use client';

import { Button } from '@/components/shadcn-ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/shadcn-ui/card';
import { DescriptionSection } from '@/components/ui/setting/object/field-config/description-section';
import { FieldConfigHeader } from '@/components/ui/setting/object/field-config/field-config-header';
import { IconAndNameSection } from '@/components/ui/setting/object/field-config/icon-and-name-section';
import { PreviewSection } from '@/components/ui/setting/object/field-config/preview-section';
import { ValuesSection } from '@/components/ui/setting/object/field-config/values-section';
import { routerPath } from '@/configs/router-path';
import { useCreateOneFieldMetadataItem } from '@/hooks/object-metadata/use-create-one-field-metadata-item';
import { useFieldConfiguration } from '@/hooks/object-metadata/use-field-configuration';
import { useObjectMetadataComponent } from '@/hooks/object-metadata/use-object-metadata-component';
import { FIELD_TYPES } from '@/types/fields/fields-type';
import { AlertDialog, AlertDialogDescription } from '@radix-ui/react-alert-dialog';
import { Separator } from '@radix-ui/react-dropdown-menu';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import { FiAlertCircle } from 'react-icons/fi';
import { toast } from 'sonner';

export default function ConfigureFieldPage() {
  const router = useRouter();
  const params = useParams();
  const searchParams = useSearchParams();
  const fieldType = searchParams.get('fieldType');
  const namePlural = Array.isArray(params.namePlural)
    ? params.namePlural[0]
    : params.namePlural || '';

  const { objectMetadataItem, refetch } = useObjectMetadataComponent({ namePlural: namePlural || '' });
  const { createOneFieldMetadataItem } = useCreateOneFieldMetadataItem();
  const {
    config,
    setConfig,
    isLoading,
    errors,
    hasAttemptedSave,
    validateAndSave,
  } = useFieldConfiguration(fieldType, objectMetadataItem?.id);

  useEffect(() => {
    if (!fieldType || !namePlural) {
      router.push(`${routerPath.settingObjects}/${namePlural || 'unknown'}${routerPath.createFieldObject}`);
    }
  }, [fieldType, namePlural, router]);

  const handleSave = async () => {
    try {
      await validateAndSave(async (fieldInput) => {
        await createOneFieldMetadataItem(fieldInput);
        toast.success(`${config.label} field has been added to your ${namePlural} object.`);

        // Wait for the mutation to complete and cache to update
        await new Promise(resolve => setTimeout(resolve, 100));
        await refetch();
        // Navigate back to the fields list
        router.push(`${routerPath.settingObjects}/${namePlural}`);
      });
    } catch (error) {
      console.error('Error saving field:', error);
      toast.error('Failed to create field');
    }
  };

  const handleBack = () => {
    router.push(`${routerPath.settingObjects}/${namePlural}${routerPath.createFieldObject}`);
  };

  const fieldTypeInfo = FIELD_TYPES.find(ft => ft.id === fieldType);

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
      <FieldConfigHeader
        fieldTypeName={fieldTypeInfo.name}
        isLoading={isLoading}
        onBack={handleBack}
        onSave={handleSave}
      />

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
