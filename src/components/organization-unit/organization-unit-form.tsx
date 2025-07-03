/* eslint-disable react/no-array-index-key */
'use client';
import type {
  OrganizationUnitFormValues,
} from '@/validations/organization-unit-form-schema';
import { DatePickerField } from '@/components/custom-fields/date-picker-field';
import { SelectField } from '@/components/custom-fields/select-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import TextAreaField from '@/components/custom-fields/text-field/textarea-field';
import { Button } from '@/components/shadcn-ui/button';
import HeadingForm from '@/components/ui/heading-form';
import { routerPath } from '@/configs/router-path';
import { useCreateOneOrganizationUnitMutation } from '@/generated/graphql';
import { GET_ORGANIZATION_UNITS, ORGANIZATION_UNIT_QUERY_NAME } from '@/services/graphql/organization-unit/queries/find-many-organization-units';
import {
  organizationUnitFormSchema,
  OrganizationUnitTypeEnum,
} from '@/validations/organization-unit-form-schema';
import { useQuery } from '@apollo/client';
import { IconPlus, IconTrash } from '@tabler/icons-react';
import { FieldArray, FormikProvider, useFormik } from 'formik';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { toFormikValidationSchema } from 'zod-formik-adapter';

type OrganizationUnit = {
  id: string;
  name: string;
};

type OrganizationUnitFormProps = {
  initialValues?: Partial<OrganizationUnitFormValues>;
  onSubmit?: (
    values: OrganizationUnitFormValues,
    formikHelpers: { setSubmitting: (isSubmitting: boolean) => void; resetForm: () => void }
  ) => Promise<void>;
};

export default function OrganizationUnitForm({ initialValues, onSubmit }: OrganizationUnitFormProps = {}) {
  const router = useRouter();
  const t = useTranslations('organization');

  const { data: organizationUnitsData } = useQuery(GET_ORGANIZATION_UNITS, {
    variables: { page: 1, limit: 1000 },
  });

  const parentOptions
    = organizationUnitsData?.organizationUnitsList?.organizationUnits.map((unit: OrganizationUnit) => ({
      label: unit.name,
      value: unit.id,
    })) || [];

  const ORGANIZATION_UNIT_TYPE_OPTIONS = Object.values(OrganizationUnitTypeEnum).map(
    type => ({
      label: t(`type.${type}`),
      value: type,
    }),
  );

  const [createOneOrganizationUnitMutation, { loading }] = useCreateOneOrganizationUnitMutation({
    refetchQueries: [ORGANIZATION_UNIT_QUERY_NAME],
  });

  const formik = useFormik<OrganizationUnitFormValues>({
    initialValues: {
      name: '',
      code: '',
      type: OrganizationUnitTypeEnum.DEPARTMENT,
      description: '',
      email: '',
      additionalEmails: [],
      phone: '',
      phoneCountryCode: '',
      phoneCallingCode: '',
      additionalPhones: [],
      website: '',
      establishedAt: null,
      headCount: undefined,
      budget: undefined,
      isActive: true,
      position: undefined,
      parentId: null,
      ...initialValues,
    },
    enableReinitialize: true,
    validationSchema: toFormikValidationSchema(organizationUnitFormSchema),
    onSubmit: async (values, formikHelpers) => {
      if (onSubmit) {
        await onSubmit(values, formikHelpers);
        return;
      }
      try {
        const input = {
          ...values,
          establishedAt: values.establishedAt
            ? new Date(values.establishedAt).toISOString().split('T')[0]
            : undefined,
          parentId: values.parentId || null,
        };
        delete (input as any).__typename;
        delete (input as any).id;
        delete (input as any).createdAt;
        delete (input as any).updatedAt;
        await createOneOrganizationUnitMutation({ variables: { input } });
        toast.success(t('form.create_success'));
        formikHelpers.resetForm();
        router.push(routerPath.organization);
      } catch (error: any) {
        toast.error(error?.message || t('form.create_error'));
      } finally {
        formikHelpers.setSubmitting(false);
      }
    },
  });

  return (
    <FormikProvider value={formik}>
      <form onSubmit={formik.handleSubmit} className="max-w-4xl mx-auto space-y-8">
        <HeadingForm
          title={t('form.create_title')}
          description={t('form.create_description')}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InputField label={t('form.name')} name="name" formik={formik} required />
          <InputField label={t('form.code')} name="code" formik={formik} />
          <SelectField
            label={t('form.type')}
            name="type"
            options={ORGANIZATION_UNIT_TYPE_OPTIONS}
            formik={formik}
            required
          />
          <SelectField
            label={t('form.parent_id')}
            name="parentId"
            options={parentOptions}
            formik={formik}
          />
          <InputField label={t('form.email')} name="email" type="email" formik={formik} />
          <InputField label={t('form.website')} name="website" type="url" formik={formik} />
          <DatePickerField
            label={t('form.established_at')}
            selected={formik.values.establishedAt ? new Date(formik.values.establishedAt) : undefined}
            onSelect={(date: Date) => formik.setFieldValue('establishedAt', date)}
          />
          <InputField label={t('form.head_count')} name="headCount" type="number" formik={formik} />
          <InputField label={t('form.budget')} name="budget" type="number" formik={formik} />
          <InputField label={t('form.position')} name="position" type="number" formik={formik} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <InputField label={t('form.phone_country_code')} name="phoneCountryCode" formik={formik} />
          <InputField label={t('form.phone_calling_code')} name="phoneCallingCode" formik={formik} />
          <InputField label={t('form.phone')} name="phone" formik={formik} />
        </div>

        <FieldArray name="additionalEmails">
          {({ push, remove }) => (
            <div>
              <h3 className="text-lg font-medium mb-2">{t('form.additional_emails')}</h3>
              {formik.values.additionalEmails?.map((_, index) => (
                <div key={index} className="flex items-center gap-2 mb-2">
                  <InputField name={`additionalEmails.${index}`} formik={formik} classWapper="flex-grow" />
                  <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)}>
                    <IconTrash className="h-4 w-4 text-red-500" />
                  </Button>
                </div>
              ))}
              <Button type="button" variant="outline" size="sm" onClick={() => push('')}>
                <IconPlus className="h-4 w-4 mr-2" />
                {t('form.add_email')}
              </Button>
            </div>
          )}
        </FieldArray>

        <FieldArray name="additionalPhones">
          {({ push, remove }) => (
            <div>
              <h3 className="text-lg font-medium mb-2">{t('form.additional_phones')}</h3>
              {formik.values.additionalPhones?.map((_, index) => (
                <div key={index} className="flex items-center gap-2 mb-2">
                  <InputField name={`additionalPhones.${index}`} formik={formik} classWapper="flex-grow" />
                  <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)}>
                    <IconTrash className="h-4 w-4 text-red-500" />
                  </Button>
                </div>
              ))}
              <Button type="button" variant="outline" size="sm" onClick={() => push('')}>
                <IconPlus className="h-4 w-4 mr-2" />
                {t('form.add_phone')}
              </Button>
            </div>
          )}
        </FieldArray>

        <TextAreaField
          label={t('form.description')}
          name="description"
          formik={formik}
        />
        <div className="flex items-center gap-2">
          <input
            id="isActive"
            name="isActive"
            type="checkbox"
            checked={formik.values.isActive}
            onChange={formik.handleChange}
          />
          <label htmlFor="isActive">{t('form.is_active')}</label>
        </div>

        <Button type="submit" disabled={loading || formik.isSubmitting}>
          {loading ? t('form.creating') : t('management.create_new')}
        </Button>
      </form>
    </FormikProvider>
  );
}
