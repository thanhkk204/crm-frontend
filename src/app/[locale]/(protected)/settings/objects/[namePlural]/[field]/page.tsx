'use client';

import { InputField } from '@/components/custom-fields/text-field/input-field';
import TextAreaField from '@/components/custom-fields/text-field/textarea-field';
import SettingsDataModelFieldSettingsFormCard from '@/components/settings/objects/settings-data-model-field-settings-form-card';
import { Button } from '@/components/shadcn-ui/button';
import HeadingForm from '@/components/ui/heading-form';
import IconsPopover from '@/components/ui/icons-popover';
import FormFieldsProvider from '@/contexts/form-fields-provider';
import { useObjectItemsProvider } from '@/contexts/object-items-provider';
import { isLabelIdentifierField } from '@/helpers/object-metadata/is-label-identifier-field';
import { useUpdateOneFieldMetadataItem } from '@/hooks/object-metadata/use-update-one-field-metadata-item';
import { IconArchive } from '@tabler/icons-react';
import { useFormik } from 'formik';
import { useParams } from 'next/navigation';
import { useEffect, useMemo } from 'react';

const FieldObject = () => {
  const { namePlural, field } = useParams<{ namePlural: string; field: string }>();
  const { handleFindObjItems } = useObjectItemsProvider();
  const currentObjItem = handleFindObjItems(namePlural ?? '');
  const fieldMetadataItem = useMemo(() => currentObjItem?.fields?.find(item => item?.name === field), [currentObjItem?.fields, field]);
  const { updateOneFieldMetadataItem, loading } = useUpdateOneFieldMetadataItem();

  const formik = useFormik({
    initialValues: {
      description: '',
      icon: '',
      label: '',
    },
    onSubmit: (values) => {
      if (!fieldMetadataItem?.id || loading) {
        return;
      }
      updateOneFieldMetadataItem({
        fieldMetadataIdToUpdate: fieldMetadataItem?.id,
        objectMetadataId: currentObjItem?.id,
        updatePayload: {
          ...values,
        },
      });
    },
  });

  const isLabelIdentifier = isLabelIdentifierField({
    fieldMetadataItem: { id: fieldMetadataItem?.id ?? '', name: fieldMetadataItem?.name ?? '' },
    objectMetadataItem: { labelIdentifierFieldMetadataId: currentObjItem?.labelIdentifierFieldMetadataId ?? '' },
  });

  useEffect(() => {
    if (fieldMetadataItem) {
      formik?.setValues({
        description: fieldMetadataItem?.description ?? '',
        icon: fieldMetadataItem?.icon ?? '',
        label: fieldMetadataItem?.label ?? '',
      });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fieldMetadataItem]);

  return (
    <form onSubmit={formik.handleSubmit}>
      <HeadingForm
        title={fieldMetadataItem?.label}
        endContentHeading={<Button type="submit" disabled={loading} size="sm" className="w-fit min-w-24">Save</Button>}
        classNameWrapperHeading="items-center justify-between gap-5 flex-row"
        classNameHeading="text-xl"
        classNameContent="space-y-5"
      >
        <HeadingForm title="Icon and Name" description="The name and icon of this field" classNameContent="flex items-center gap-2 w-full">
          <IconsPopover
            selectedIconKey={formik?.values?.icon ?? ''}
            onChange={key => formik?.setFieldValue('icon', key)}
          />
          <InputField name="label" placeholder="Employees" className="h-8" classWapper="flex-1" formik={formik} />
        </HeadingForm>
        <HeadingForm title="Values" description="The values of this field">
          <FormFieldsProvider formik={formik}>
            <SettingsDataModelFieldSettingsFormCard fieldMetadataItem={fieldMetadataItem} objectMetadataItem={currentObjItem} />
          </FormFieldsProvider>
        </HeadingForm>
        <HeadingForm title="Description" description="The description of this field">
          <TextAreaField placeholder="Write a description" rows={3} name="description" formik={formik} />
        </HeadingForm>
        {!isLabelIdentifier && (
          <HeadingForm title="Danger zone" description="Deactivate object" classNameContent="space-y-5">
            <Button type="button" variant="outline" styleBtn="outline-destructive" size="sm" disabled={loading}>
              <IconArchive size={16} />
              Deactivate
            </Button>
          </HeadingForm>
        )}

      </HeadingForm>
    </form>
  );
};

export default FieldObject;
