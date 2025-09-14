import { IconCheck } from '@tabler/icons-react';
import { useMemo } from 'react';
import { z } from 'zod';
import { SelectField } from '@/components/custom-fields/select-field';
import RenderWithIcon from '@/components/custom-fields/select-field/render-with-icon';
import { BOOLEAN_DATA_MODEL_SELECT_OPTIONS } from '@/constants/boolean-data-model-select-options';
import { useFormFieldsProvider } from '@/contexts/form-fields-provider';
import SelectorDefaultBox from '../../default/selector-default-box';

// eslint-disable-next-line react-refresh/only-export-components
export const settingsDataModelFieldBooleanFormSchema = z.object({
  defaultValue: z.boolean(),
});

export type SettingsDataModelFieldBooleanFormValues = z.infer<
  typeof settingsDataModelFieldBooleanFormSchema
>;

export const SettingsDataModelFieldBooleanForm = () => {
  const { formik } = useFormFieldsProvider();
  const options = useMemo(
    () =>
      BOOLEAN_DATA_MODEL_SELECT_OPTIONS.map(option => ({
        ...option,
        label: option.label,
      })),
    [],
  );
  return (
    <SelectorDefaultBox
      icon={<IconCheck size={19} className="text-666666" />}
      title="Default Value"
      description="Select the default value for this boolean field"
    >
      <SelectField
        formik={formik}
        hiddenInput
        classWapper="w-[150px]"
        options={options}
        name="defaultValue"
        hiddenClearable
        placeholder="Select"
        renderValue={RenderWithIcon as any}
        renderItem={RenderWithIcon}
      />
    </SelectorDefaultBox>
  );
};
