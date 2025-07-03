import type { settingsDataModelFieldDateFormSchema } from '@/validations/settings-data-model-field-date-form-schema';
import type { z } from 'zod';
import SelectScrollDataModelDate from '@/components/selects-scroll/select-scroll-data-model-date';
import { useFormFieldsProvider } from '@/contexts/form-fields-provider';
import { IconSlash } from '@tabler/icons-react';
import SelectorDefaultBox from '../../default/selector-default-box';

export type SettingsDataModelFieldDateFormValues = z.infer<
  typeof settingsDataModelFieldDateFormSchema
>;

type SettingsDataModelFieldDateFormProps = {
  disabled?: boolean;
};

export const SettingsDataModelFieldDateForm = ({
  disabled,
}: SettingsDataModelFieldDateFormProps) => {
  const { formik } = useFormFieldsProvider();
  return (
    <>
      <SelectorDefaultBox
        icon={<IconSlash size={19} className="text-666666" />}
        title="Display Format"
        description="Choose the format used to display date value"
      >
        <SelectScrollDataModelDate
          disabled={disabled}
          formik={formik}
        />
      </SelectorDefaultBox>
    </>
  );
};
