import type { ObjectMetadataItem } from '@/types/graphql';
import type { SettingsDataModelObjectAboutFormValues } from '@/validations/settings-data-model-object-about-form-schema';
import type { FC } from 'react';
import { SelectField } from '@/components/custom-fields/select-field';
import { InputField } from '@/components/custom-fields/text-field/input-field';
import TextAreaField from '@/components/custom-fields/text-field/textarea-field';
import { Button } from '@/components/shadcn-ui/button';
import AvatarPlaceholder from '@/components/ui/avatar-placeholder';
import HeadingForm from '@/components/ui/heading-form';
import IconsPopover from '@/components/ui/icons-popover';
import { SelectorWrapper } from '@/components/ui/selector';
import { useUpdateOneObjectMetadataItem } from '@/services/client/metadata/use-update-one-object-metadata-item';
import { capitalize } from '@/utils/capitalize';
import { isDefined } from '@/utils/isDefined';
import { computeMetadataNameFromLabel } from '@/utils/multiple-objects/compute-metadata-name-from-label';
import { settingsDataModelObjectAboutFormSchema } from '@/validations/settings-data-model-object-about-form-schema';
import { useFormik } from 'formik';
import plural from 'pluralize';
import { toFormikValidationSchema } from 'zod-formik-adapter';
import SettingsDataModelFieldPreviewCard from '../settings-data-model-field-preview-card';
import SettingsDataModelPreviewFormCard from '../settings-data-model-preview-form-card';

type TabObjectSettingProps = {
  objectMetadataItem?: ObjectMetadataItem;
};

const TabObjectSetting: FC<TabObjectSettingProps> = ({
  objectMetadataItem,
}) => {
  const { updateOneObjectMetadataItem, loading }
    = useUpdateOneObjectMetadataItem();

  const updateObjectMetadata = async (formValues: any) => {
    const updatePayload = { ...formValues };

    if (!objectMetadataItem?.isCustom) {
      const {
        nameSingular: _,
        namePlural: __,
        ...payloadWithoutNames
      } = updatePayload;

      return await updateOneObjectMetadataItem({
        idToUpdate: objectMetadataItem?.id,
        updatePayload: payloadWithoutNames,
      });
    }

    return await updateOneObjectMetadataItem({
      idToUpdate: objectMetadataItem?.id,
      updatePayload,
    });
  };

  const formik = useFormik<SettingsDataModelObjectAboutFormValues>({
    initialValues: {
      description: objectMetadataItem?.description ?? '',
      icon: objectMetadataItem?.icon ?? '',
      isLabelSyncedWithName: objectMetadataItem?.isLabelSyncedWithName ?? false,
      labelPlural: objectMetadataItem?.labelPlural ?? '',
      labelSingular: objectMetadataItem?.labelSingular ?? '',
      namePlural: objectMetadataItem?.namePlural ?? '',
      nameSingular: objectMetadataItem?.nameSingular ?? '',
    },
    onSubmit: (value) => {
      updateObjectMetadata(value);
    },
    validationSchema: toFormikValidationSchema(
      settingsDataModelObjectAboutFormSchema,
    ),
  });

  const isLabelSyncedWithName = formik?.values?.isLabelSyncedWithName;

  const fillNamePluralFromLabelPlural = (labelPlural: string | undefined) => {
    if (!isDefined(labelPlural)) {
      return;
    }
    formik.setFieldValue(
      'namePlural',
      computeMetadataNameFromLabel(labelPlural),
    );
  };

  const fillLabelPlural = (labelSingular: string | undefined) => {
    if (!isDefined(labelSingular)) {
      return;
    }
    fillNamePluralFromLabelPlural(plural(labelSingular));
  };

  const fillNameSingularFromLabelSingular = (
    labelSingular: string | undefined,
  ) => {
    if (!isDefined(labelSingular)) {
      return;
    }
    formik.setFieldValue(
      'nameSingular',
      computeMetadataNameFromLabel(labelSingular),
    );
  };

  return (
    <form onSubmit={formik.handleSubmit} className="space-y-5">
      <HeadingForm
        title="About"
        description="Name in both singular (e.g., 'Invoice') and plural (e.g., 'Invoices') forms."
        classNameContent="space-y-5"
      >
        <div className="grid grid-cols-[2rem_1fr_1fr] gap-2">
          <IconsPopover
            selectedIconKey={formik?.values?.icon}
            onChange={(iconKey) => {
              formik?.setFieldValue('icon', iconKey);
            }}
          />
          <InputField
            name="labelSingular"
            value={formik?.values?.labelSingular ?? ''}
            placeholder="Singular"
            className="h-8"
            onChange={(e) => {
              const value = capitalize((e?.target as any)?.value ?? '');
              formik?.setFieldValue('labelSingular', value);
              fillLabelPlural(value);
              if (isLabelSyncedWithName === true) {
                fillNameSingularFromLabelSingular(value);
              }
            }}
            maxLength={63}
          />
          <InputField
            name="labelPlural"
            value={objectMetadataItem?.labelPlural ?? ''}
            placeholder="Plural"
            className="h-8"
            maxLength={63}
            onChange={(e) => {
              const value = capitalize((e?.target as any)?.value ?? '');
              formik?.setFieldValue('labelPlural', value);
              if (isLabelSyncedWithName === true) {
                fillNamePluralFromLabelPlural(value);
              }
            }}
          />
          <TextAreaField
            name="description"
            placeholder="Write a description"
            classWapper="col-span-3"
            formik={formik}
          />
        </div>

        <div className="flex justify-end items-end">
          <Button type="submit" disabled={loading}>
            Save
          </Button>
        </div>
      </HeadingForm>

      <HeadingForm
        title="Options"
        description="Choose the fields that will identify your records"
        classNameContent="space-y-5"
      >
        <SettingsDataModelPreviewFormCard
          classNameForm="grid grid-cols-2 gap-4"
          preview={(
            <SettingsDataModelFieldPreviewCard
              objectMetadataItem={objectMetadataItem}
            >
              <Button
                variant="gray"
                className="h-6 gap-1 text-sm bg-silver-gray text-333333 hover:bg-silver-gray/90 px-2"
              >
                <AvatarPlaceholder
                  className="text-[#3b7010] bg-[#d6f5bc]"
                  name={objectMetadataItem?.labelSingular?.[0]}
                />
                {objectMetadataItem?.labelSingular}
              </Button>
            </SettingsDataModelFieldPreviewCard>
          )}
          form={(
            <SelectorWrapper className="grid grid-cols-2 gap-5">
              <SelectField
                options={[]}
                name="ss"
                label="Record label"
                disabled
              />
              <SelectField
                options={[]}
                name="ss"
                label="Record image"
                disabled
              />
            </SelectorWrapper>
          )}
        />
      </HeadingForm>

      <HeadingForm
        title="Danger zone"
        description="Deactivate object"
        classNameContent="space-y-5"
      >
        <Button
          variant="outline"
          styleBtn="outline-destructive"
          size="sm"
          onClick={() => {
            updateObjectMetadata({ isActice: !objectMetadataItem?.isActive });
          }}
        >
          Deactivate
        </Button>
      </HeadingForm>
    </form>
  );
};

export default TabObjectSetting;
