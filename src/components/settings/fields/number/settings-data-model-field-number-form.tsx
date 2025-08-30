import { InputField } from '@/components/custom-fields/text-field/input-field';
import SelectScrollDataModelNumber from '@/components/selects-scroll/select-scroll-data-model-number';
import { useFormFieldsProvider } from '@/contexts/form-fields-provider';
import { numberFieldDefaultValueSchema } from '@/validations/number-field-default-value-schema';
import { IconDecimal, IconEye } from '@tabler/icons-react';
import { z } from 'zod';
import SelectorDefaultBox from '../../default/selector-default-box';

// eslint-disable-next-line react-refresh/only-export-components
export const settingsDataModelFieldNumberFormSchema = z.object({
  settings: numberFieldDefaultValueSchema,
});

export type SettingsDataModelFieldNumberFormValues = z.infer<
  typeof settingsDataModelFieldNumberFormSchema
>;

export const SettingsDataModelFieldNumberForm = () => {
  const { formik } = useFormFieldsProvider();
  return (
    <>
      <SelectorDefaultBox
        icon={<IconEye size={19} className="text-666666" />}
        title="Number type"
        description="Display as a plain number or a percentage"
      >
        <SelectScrollDataModelNumber classWapper="w-[150px]" formik={formik} />
      </SelectorDefaultBox>

      <SelectorDefaultBox
        icon={<IconDecimal size={19} className="text-666666" />}
        title="Number of decimals"
        description="Choose the format used to display date value"
      >
        <InputField
          formik={formik}
          name="settings.decimals"
          placeholder="0"
          classWapper="w-[150px]"
          type="number"
          min={0}
        />
      </SelectorDefaultBox>
    </>
  );
};
